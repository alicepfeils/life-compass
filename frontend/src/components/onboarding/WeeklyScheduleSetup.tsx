import { useEffect } from "react";
import { ScheduleEvent } from "@/types/planner";
import HybridSchedule from "../schedule/HybridSchedule";

interface Props {
  events: ScheduleEvent[];
  onChange: (events: ScheduleEvent[]) => void;
  setCanProceed: (can: boolean) => void;
}

export default function WeeklyScheduleSetup({ events, onChange, setCanProceed }: Props) {
  useEffect(() => { setCanProceed(true); }, [setCanProceed]);
  
  return (
    <div className="w-full text-center fade-in-up">
      <h3 className="text-xl font-bold mb-4 px-2 text-left">My Weekly Routine</h3>
      <HybridSchedule initialEvents={events} onChange={onChange} />
    </div>
  );
}
