from typing import Optional, Literal, Any
from pydantic import BaseModel, Field


# ── Life Wheel ─────────────────────────────────────────────────────────────

class LifeCategory(BaseModel):
    id: str
    name: str


class LifeWheelEntryCreate(BaseModel):
    categories: dict[str, float] = Field(..., description="category_id -> score (0-10)")


class LifeWheelEntry(LifeWheelEntryCreate):
    id: str
    date: str
    user_id: str


# ── Goals ───────────────────────────────────────────────────────────────────

class Goals(BaseModel):
    life: str = ""
    year: str = ""
    month: str = ""
    day: str = ""


# ── Emotions ────────────────────────────────────────────────────────────────

EmotionLiteral = Literal[
    "joy", "love", "anger", "disgust", "sadness", "fear",
    "despair", "hope", "pride", "guilt", "disappointment",
    "distrust", "calm", "shame", "anxiety", "tiredness",
    "confusion", "worry", "longing", "loneliness",
]


class EmotionRecordCreate(BaseModel):
    emotion: EmotionLiteral
    intensity: int = Field(ge=1, le=10)
    date: str  # yyyy-MM-dd


class EmotionRecord(EmotionRecordCreate):
    id: str
    user_id: str
    timestamp: int


# ── Habits ──────────────────────────────────────────────────────────────────

class Habit(BaseModel):
    id: str
    name: str
    measurement_type: Literal["yesno", "time", "number"]


class HabitCreate(BaseModel):
    name: str
    measurement_type: Literal["yesno", "time", "number"]


class HabitRecordCreate(BaseModel):
    habit_id: str
    date: str  # yyyy-MM-dd
    value: Any  # bool | str | int


class HabitRecord(HabitRecordCreate):
    id: str
    user_id: str


# ── Schedule ────────────────────────────────────────────────────────────────

class ScheduleEventCreate(BaseModel):
    day: str
    start_hour: int = Field(ge=0, le=23)
    end_hour: int = Field(ge=1, le=24)
    text: str
    color: str


class ScheduleEvent(ScheduleEventCreate):
    id: str
    user_id: str


# ── Daily Record ────────────────────────────────────────────────────────────

class DailyCheckUpdate(BaseModel):
    event_id: str
    done: bool
    note: str = ""


class DailyRecordUpdate(BaseModel):
    schedule_checks: list[DailyCheckUpdate] = []
    notes: str = ""


# ── App Settings ─────────────────────────────────────────────────────────────

class AppSettings(BaseModel):
    phrase_source: Literal["predefined", "custom"] = "predefined"
    custom_phrases: list[str] = []
    my_day_modules: list[str] = ["phrase", "schedule", "habits", "emotions", "notes", "dayGoals"]
    my_journey_modules: list[str] = ["lifeWheel", "emotionCharts", "habitCharts", "goals"]


# ── Profile ──────────────────────────────────────────────────────────────────

class UserProfile(BaseModel):
    uid: str
    email: Optional[str] = None
    display_name: Optional[str] = None
    onboarding_complete: bool = False
    selected_categories: list[LifeCategory] = []
    goals: Goals = Goals()
    settings: AppSettings = AppSettings()
