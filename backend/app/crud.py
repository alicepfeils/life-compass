"""
Realtime Database helper utilities.

Every public function takes a `uid` (the Firebase Auth user ID)
and operates on that user's path, keeping data fully isolated.
"""

from datetime import datetime, date
from uuid import uuid4
from firebase_admin import db
from app.firebase import get_db_reference
from app.models import (
    UserProfile, Goals, AppSettings, LifeCategory,
    LifeWheelEntryCreate, LifeWheelEntry,
    EmotionRecordCreate, EmotionRecord,
    HabitCreate, Habit, HabitRecordCreate, HabitRecord,
    ScheduleEventCreate, ScheduleEvent,
    DailyRecordUpdate,
)


# ── helpers ──────────────────────────────────────────────────────────────────

def _user_ref(uid: str):
    return get_db_reference(f"users/{uid}")


def _col(uid: str, name: str):
    return get_db_reference(f"users/{uid}/{name}")


def _today() -> str:
    return date.today().isoformat()


def _dict_to_list(data) -> list[dict]:
    if not data:
        return []
    if isinstance(data, dict):
        return list(data.values())
    return data


# ── User / Profile ────────────────────────────────────────────────────────────

def get_or_create_profile(uid: str, email: str | None, display_name: str | None) -> dict:
    ref = _user_ref(uid)
    data = ref.get()
    
    # In RTDB, if we store the whole profile at the uid path, data will be the dict
    # However, if it's empty, we create it.
    if data and isinstance(data, dict) and "uid" in data:
        return data
        
    profile = {
        "uid": uid,
        "email": email,
        "display_name": display_name,
        "onboarding_complete": False,
        "selected_categories": [],
        "goals": {"life": "", "year": "", "month": "", "day": ""},
        "settings": {
            "phrase_source": "predefined",
            "custom_phrases": [],
            "my_day_modules": ["phrase", "schedule", "habits", "emotions", "notes", "dayGoals"],
            "my_journey_modules": ["lifeWheel", "emotionCharts", "habitCharts", "goals"],
        },
        "created_at": {".sv": "timestamp"},
    }
    ref.set(profile)
    return profile


def update_profile(uid: str, data: dict) -> dict:
    ref = _user_ref(uid)
    ref.update(data)
    return ref.get()


# ── Life Wheel ────────────────────────────────────────────────────────────────

def create_life_wheel_entry(uid: str, payload: LifeWheelEntryCreate) -> dict:
    entry_id = str(uuid4())
    data = {
        "id": entry_id,
        "user_id": uid,
        "date": _today(),
        "categories": payload.categories,
        "created_at": {".sv": "timestamp"},
    }
    _col(uid, "lifeWheel").child(entry_id).set(data)
    return data


def list_life_wheel_entries(uid: str) -> list[dict]:
    data = _col(uid, "lifeWheel").get()
    items = _dict_to_list(data)
    return sorted(items, key=lambda x: x.get("date", ""), reverse=True)


# ── Emotions ──────────────────────────────────────────────────────────────────

def create_emotion_record(uid: str, payload: EmotionRecordCreate) -> dict:
    rec_id = str(uuid4())
    data = {
        "id": rec_id,
        "user_id": uid,
        "emotion": payload.emotion,
        "intensity": payload.intensity,
        "date": payload.date,
        "timestamp": int(datetime.utcnow().timestamp()),
    }
    _col(uid, "emotions").child(rec_id).set(data)
    return data


def list_emotion_records(uid: str, limit: int = 90) -> list[dict]:
    data = _col(uid, "emotions").get()
    items = _dict_to_list(data)
    sorted_items = sorted(items, key=lambda x: x.get("timestamp", 0), reverse=True)
    return sorted_items[:limit]


# ── Habits ────────────────────────────────────────────────────────────────────

def create_habit(uid: str, payload: HabitCreate) -> dict:
    habit_id = str(uuid4())
    data = {"id": habit_id, "user_id": uid, "name": payload.name, "measurement_type": payload.measurement_type}
    _col(uid, "habits").child(habit_id).set(data)
    return data


def list_habits(uid: str) -> list[dict]:
    data = _col(uid, "habits").get()
    return _dict_to_list(data)


def delete_habit(uid: str, habit_id: str) -> None:
    _col(uid, "habits").child(habit_id).delete()


def upsert_habit_record(uid: str, payload: HabitRecordCreate) -> dict:
    rec_id = f"{payload.date}_{payload.habit_id}"
    data = {
        "id": rec_id,
        "user_id": uid,
        "habit_id": payload.habit_id,
        "date": payload.date,
        "value": payload.value,
    }
    _col(uid, "habitRecords").child(rec_id).update(data)
    return data


def list_habit_records(uid: str, date_from: str | None = None) -> list[dict]:
    data = _col(uid, "habitRecords").get()
    items = _dict_to_list(data)
    if date_from:
        items = [i for i in items if i.get("date", "") >= date_from]
    return sorted(items, key=lambda x: x.get("date", ""), reverse=True)


# ── Schedule ──────────────────────────────────────────────────────────────────

def upsert_schedule_event(uid: str, payload: ScheduleEventCreate) -> dict:
    event_id = str(uuid4())
    data = {
        "id": event_id,
        "user_id": uid,
        "day": payload.day,
        "start_hour": payload.start_hour,
        "end_hour": payload.end_hour,
        "text": payload.text,
        "color": payload.color,
    }
    _col(uid, "scheduleEvents").child(event_id).set(data)
    return data


def list_schedule_events(uid: str) -> list[dict]:
    data = _col(uid, "scheduleEvents").get()
    return _dict_to_list(data)


def delete_schedule_event(uid: str, event_id: str) -> None:
    _col(uid, "scheduleEvents").child(event_id).delete()


# ── Daily Record ──────────────────────────────────────────────────────────────

def upsert_daily_record(uid: str, date_str: str, payload: DailyRecordUpdate) -> dict:
    data = {
        "date": date_str,
        "user_id": uid,
        "schedule_checks": [c.dict() for c in payload.schedule_checks],
        "notes": payload.notes,
        "updated_at": {".sv": "timestamp"},
    }
    _col(uid, "dailyRecords").child(date_str).update(data)
    return data


def get_daily_record(uid: str, date_str: str) -> dict | None:
    return _col(uid, "dailyRecords").child(date_str).get()
