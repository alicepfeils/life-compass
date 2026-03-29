from fastapi import APIRouter, Depends, HTTPException, status
from app.dependencies import get_current_user
from app.models import (
    UserProfile, Goals, AppSettings, LifeCategory,
    LifeWheelEntryCreate, LifeWheelEntry,
    EmotionRecordCreate,
    HabitCreate, HabitRecordCreate,
    ScheduleEventCreate,
    DailyRecordUpdate,
)
from app import crud

router = APIRouter(prefix="/api", tags=["Life Planner"])


# ── Auth / Profile ────────────────────────────────────────────────────────────

@router.post("/auth/login", summary="Create or fetch user profile on login")
async def login(user: dict = Depends(get_current_user)):
    """Called by the frontend immediately after Firebase login."""
    profile = crud.get_or_create_profile(
        uid=user["uid"],
        email=user.get("email"),
        display_name=user.get("name"),
    )
    return profile


@router.get("/profile", summary="Get current user profile")
async def get_profile(user: dict = Depends(get_current_user)):
    doc = crud.get_or_create_profile(user["uid"], user.get("email"), user.get("name"))
    return doc


@router.patch("/profile", summary="Update profile fields (goals, settings, categories, onboarding flag)")
async def update_profile(payload: dict, user: dict = Depends(get_current_user)):
    # payload is free-form; clients pass only the fields they want to update
    allowed_keys = {"onboarding_complete", "selected_categories", "goals", "settings"}
    filtered = {k: v for k, v in payload.items() if k in allowed_keys}
    if not filtered:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="No valid fields to update.")
    return crud.update_profile(user["uid"], filtered)


# ── Life Wheel ────────────────────────────────────────────────────────────────

@router.post("/life-wheel", summary="Create a new Life Wheel snapshot")
async def create_life_wheel(payload: LifeWheelEntryCreate, user: dict = Depends(get_current_user)):
    return crud.create_life_wheel_entry(user["uid"], payload)


@router.get("/life-wheel", summary="List all Life Wheel snapshots (newest first)")
async def list_life_wheel(user: dict = Depends(get_current_user)):
    return crud.list_life_wheel_entries(user["uid"])


# ── Emotions ──────────────────────────────────────────────────────────────────

@router.post("/emotions", summary="Log an emotion")
async def log_emotion(payload: EmotionRecordCreate, user: dict = Depends(get_current_user)):
    return crud.create_emotion_record(user["uid"], payload)


@router.get("/emotions", summary="List emotion records (last 90 entries)")
async def list_emotions(user: dict = Depends(get_current_user)):
    return crud.list_emotion_records(user["uid"])


# ── Habits ────────────────────────────────────────────────────────────────────

@router.post("/habits", summary="Create a new habit tracker")
async def create_habit(payload: HabitCreate, user: dict = Depends(get_current_user)):
    return crud.create_habit(user["uid"], payload)


@router.get("/habits", summary="List all habits")
async def list_habits(user: dict = Depends(get_current_user)):
    return crud.list_habits(user["uid"])


@router.delete("/habits/{habit_id}", summary="Delete a habit")
async def delete_habit(habit_id: str, user: dict = Depends(get_current_user)):
    crud.delete_habit(user["uid"], habit_id)
    return {"deleted": habit_id}


@router.put("/habit-records", summary="Upsert a daily habit record")
async def upsert_habit_record(payload: HabitRecordCreate, user: dict = Depends(get_current_user)):
    return crud.upsert_habit_record(user["uid"], payload)


@router.get("/habit-records", summary="List habit records")
async def list_habit_records(date_from: str | None = None, user: dict = Depends(get_current_user)):
    return crud.list_habit_records(user["uid"], date_from)


# ── Schedule ──────────────────────────────────────────────────────────────────

@router.post("/schedule", summary="Add a weekly schedule event")
async def create_schedule_event(payload: ScheduleEventCreate, user: dict = Depends(get_current_user)):
    return crud.upsert_schedule_event(user["uid"], payload)


@router.get("/schedule", summary="Get all weekly schedule events")
async def list_schedule_events(user: dict = Depends(get_current_user)):
    return crud.list_schedule_events(user["uid"])


@router.delete("/schedule/{event_id}", summary="Delete a schedule event")
async def delete_schedule_event(event_id: str, user: dict = Depends(get_current_user)):
    crud.delete_schedule_event(user["uid"], event_id)
    return {"deleted": event_id}


# ── Daily Records ─────────────────────────────────────────────────────────────

@router.put("/daily/{date}", summary="Save the daily log for a specific date (yyyy-MM-dd)")
async def save_daily_record(date: str, payload: DailyRecordUpdate, user: dict = Depends(get_current_user)):
    return crud.upsert_daily_record(user["uid"], date, payload)


@router.get("/daily/{date}", summary="Get the daily log for a specific date")
async def get_daily_record(date: str, user: dict = Depends(get_current_user)):
    record = crud.get_daily_record(user["uid"], date)
    if not record:
        return {"date": date, "schedule_checks": [], "notes": ""}
    return record
