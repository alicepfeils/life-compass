/**
 * api.ts — Thin client for all FastAPI backend calls.
 * All functions send the Firebase ID token in the Authorization header.
 * The backend validates it and talks to Firestore — never the frontend directly.
 */

import { auth } from "./firebase";

const BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

async function getAuthHeader(): Promise<Record<string, string>> {
  const user = auth.currentUser;
  if (!user) throw new Error("Not authenticated");
  const token = await user.getIdToken();
  return { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };
}

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
  const headers = await getAuthHeader();
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`API ${method} ${path} → ${res.status}: ${err}`);
  }
  return res.json() as Promise<T>;
}

// ── Auth ──────────────────────────────────────────────────────────────────────
export const apiLogin = () => request<any>("POST", "/api/auth/login");
export const apiGetProfile = () => request<any>("GET", "/api/profile");
export const apiUpdateProfile = (data: Record<string, unknown>) =>
  request<any>("PATCH", "/api/profile", data);

// ── Life Wheel ────────────────────────────────────────────────────────────────
export const apiCreateLifeWheel = (categories: Record<string, number>) =>
  request("POST", "/api/life-wheel", { categories });
export const apiListLifeWheel = () => request<unknown[]>("GET", "/api/life-wheel");

// ── Emotions ──────────────────────────────────────────────────────────────────
export const apiLogEmotion = (emotion: string, intensity: number, date: string) =>
  request("POST", "/api/emotions", { emotion, intensity, date });
export const apiListEmotions = () => request<unknown[]>("GET", "/api/emotions");

// ── Habits ────────────────────────────────────────────────────────────────────
export const apiCreateHabit = (name: string, measurement_type: string) =>
  request("POST", "/api/habits", { name, measurement_type });
export const apiListHabits = () => request<unknown[]>("GET", "/api/habits");
export const apiDeleteHabit = (id: string) => request("DELETE", `/api/habits/${id}`);
export const apiUpsertHabitRecord = (habit_id: string, date: string, value: unknown) =>
  request("PUT", "/api/habit-records", { habit_id, date, value });
export const apiListHabitRecords = (date_from?: string) =>
  request<unknown[]>("GET", `/api/habit-records${date_from ? `?date_from=${date_from}` : ""}`);

// ── Schedule ──────────────────────────────────────────────────────────────────
export const apiCreateScheduleEvent = (event: Record<string, unknown>) =>
  request("POST", "/api/schedule", event);
export const apiListScheduleEvents = () => request<unknown[]>("GET", "/api/schedule");
export const apiDeleteScheduleEvent = (id: string) =>
  request("DELETE", `/api/schedule/${id}`);

// ── Daily Log ─────────────────────────────────────────────────────────────────
export const apiSaveDailyRecord = (date: string, data: Record<string, unknown>) =>
  request("PUT", `/api/daily/${date}`, data);
export const apiGetDailyRecord = (date: string) =>
  request("GET", `/api/daily/${date}`);
