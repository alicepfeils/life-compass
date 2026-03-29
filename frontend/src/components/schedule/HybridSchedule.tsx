import { useState } from "react";
import { ScheduleEvent } from "@/types/planner";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import DesktopSchedule from "./DesktopSchedule";
import MobileSchedule from "./MobileSchedule";
import { EVENT_COLORS } from "@/types/planner";

interface Props {
  initialEvents?: ScheduleEvent[];
  onChange?: (events: ScheduleEvent[]) => void;
}

export default function HybridSchedule({ initialEvents, onChange }: Props) {
  const isDesktop = useMediaQuery('(min-width: 768px)');
  
  // Local state if external onChange isn't bound directly, allowing standalone use
  const [events, setEvents] = useState<ScheduleEvent[]>(initialEvents || [
    { id: "1", day: "Monday", startHour: 8, endHour: 10, text: "Deep Work", color: EVENT_COLORS[0] },
    { id: "2", day: "Wednesday", startHour: 13, endHour: 15, text: "Meetings", color: EVENT_COLORS[1] },
  ]);

  const commit = (newEvents: ScheduleEvent[]) => {
    setEvents(newEvents);
    if (onChange) onChange(newEvents);
  }

  const addEvent = (event: Omit<ScheduleEvent, "id">) => {
    commit([...events, { ...event, id: Date.now().toString() }]);
  };

  const updateEvent = (id: string, updates: Partial<ScheduleEvent>) => {
    commit(events.map(e => e.id === id ? { ...e, ...updates } : e));
  };
  
  const deleteEvent = (id: string) => {
    commit(events.filter(e => e.id !== id));
  };

  if (isDesktop) {
    return <DesktopSchedule events={events} onAdd={addEvent} onUpdate={updateEvent} onDelete={deleteEvent} />;
  }

  return <MobileSchedule events={events} onAdd={addEvent} onUpdate={updateEvent} onDelete={deleteEvent} />;
}
