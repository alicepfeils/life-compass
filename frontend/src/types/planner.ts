// src/types/planner.ts

export interface LifeCategory {
  id: string;
  name: string;
}

export interface LifeWheelEntry {
  id: string;
  date: string;
  categories: Record<string, number>;
}

export interface Goals {
  life: string;
  year: string;
  month: string;
  day: string;
}

export type Emotion = 
  | "joy" | "love" | "anger" | "disgust" | "sadness" | "fear" 
  | "despair" | "hope" | "pride" | "guilt" | "disappointment" 
  | "distrust" | "calm" | "shame" | "anxiety" | "tiredness" 
  | "confusion" | "worry" | "longing" | "loneliness";

export interface EmotionRecord {
  id: string;
  emotion: Emotion;
  intensity: number;
  date: string;
  timestamp: number;
}

export interface Habit {
  id: string;
  name: string;
  measurementType: "yesno" | "time" | "number";
}

export interface HabitRecord {
  id: string;
  habitId: string;
  date: string;
  value: boolean | string | number; // boolean for yesno, string for time (HH:mm), number for 0-10
}

export interface ScheduleEvent {
  id: string;
  day: string; // "Sunday" | "Monday" | ...
  startHour: number;
  endHour: number;
  text: string;
  color: string;
}

export interface DailyScheduleCheck {
  hour: string; // The event id or time range
  done: boolean;
  note: string;
}

export interface DailyRecord {
  date: string; // yyyy-MM-dd
  scheduleChecks: DailyScheduleCheck[];
  notes: string;
}

export interface AppSettings {
  phraseSource: "predefined" | "custom";
  customPhrases: string[];
  myDayModules: string[];
  myJourneyModules: string[];
}

export interface AppState {
  onboardingComplete: boolean;
  selectedCategories: LifeCategory[];
  lifeWheelHistory: LifeWheelEntry[];
  goals: Goals;
  emotions: EmotionRecord[];
  habits: Habit[];
  habitRecords: HabitRecord[];
  weeklyScheduleEvents: ScheduleEvent[];
  dailyRecords: Record<string, DailyRecord>;
  settings: AppSettings;
}

// Global Constants
export const CATEGORY_OPTIONS: string[] = [
  "Health", "Fun", "Career", "Romantic Life", "Family", "Friends", 
  "Social Contribution", "Spirituality", "Creativity", "Fulfillment", 
  "Emotional Balance", "Intellectual Development", "Purpose", 
  "Financial Resources", "Social Life", "Hobbies"
];

export const EMOTION_COLORS: Record<Emotion, string> = {
  joy: "#F59E0B",
  love: "#EC4899",
  anger: "#EF4444",
  disgust: "#84CC16",
  sadness: "#3B82F6",
  fear: "#8B5CF6",
  despair: "#6B7280",
  hope: "#F97316",
  pride: "#10B981",
  guilt: "#78716C",
  disappointment: "#64748B",
  distrust: "#A855F7",
  calm: "#14B8A6",
  shame: "#D97706",
  anxiety: "#F43F5E",
  tiredness: "#9CA3AF",
  confusion: "#A78BFA",
  worry: "#FB923C",
  longing: "#818CF8",
  loneliness: "#6366F1"
};

export const PREDEFINED_PHRASES = [
  "Every small step forward is progress worth celebrating.",
  "You are capable of achieving more than you know.",
  "Today is a new opportunity to grow and learn.",
  "Your journey matters, not just the destination.",
  "Embrace the process of becoming who you want to be.",
  "Self-care is not selfish, it's essential.",
  "You have the power to create positive change.",
  "Progress, not perfection, is the goal.",
  "Your potential is limitless when you believe in yourself.",
  "Each day is a chance to write a new story.",
  "Be patient with yourself; growth takes time.",
  "You are worthy of love, success, and happiness.",
  "Challenges are opportunities in disguise.",
  "Your mindset shapes your reality.",
  "Focus on what you can control, let go of what you can't."
];

export const EVENT_COLORS = [
  "#5EAAA8", "#F59E0B", "#EC4899", "#8B5CF6", "#3B82F6", "#10B981", "#F97316", "#EF4444"
];

export const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
