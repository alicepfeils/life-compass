import { useEffect } from "react";
import { Target, Calendar, CalendarDays, Sun } from "lucide-react";
import { Goals } from "@/types/planner";
import { Textarea } from "@/components/ui/textarea";

interface Props {
  goals: Goals;
  onChange: (goals: Goals) => void;
  setCanProceed: (can: boolean) => void;
}

export default function GoalsSetup({ goals, onChange, setCanProceed }: Props) {
  useEffect(() => {
    setCanProceed(true); // Optional fields
  }, [setCanProceed]);

  const updateGoal = (key: keyof Goals, val: string) => {
    onChange({ ...goals, [key]: val });
  };

  return (
    <div className="space-y-4 w-full">
      <GoalField 
        icon={<Target className="text-primary w-5 h-5" />} 
        title="Life Goals" 
        placeholder="What is your ultimate vision?" 
        value={goals.life} 
        onChange={(v: string) => updateGoal('life', v)} 
      />
      <GoalField 
        icon={<Calendar className="text-primary w-5 h-5" />} 
        title="Year Goals" 
        placeholder="What do you want to achieve this year?" 
        value={goals.year} 
        onChange={(v: string) => updateGoal('year', v)} 
      />
      <GoalField 
        icon={<CalendarDays className="text-primary w-5 h-5" />} 
        title="Month Goals" 
        placeholder="What is the focus for this month?" 
        value={goals.month} 
        onChange={(v: string) => updateGoal('month', v)} 
      />
      <GoalField 
        icon={<Sun className="text-primary w-5 h-5" />} 
        title="Day Goals" 
        placeholder="What are your main targets for today?" 
        value={goals.day} 
        onChange={(v: string) => updateGoal('day', v)} 
      />
    </div>
  );
}

function GoalField({ icon, title, placeholder, value, onChange }: any) {
  return (
    <div className="bg-muted p-4 rounded-xl border border-transparent focus-within:border-primary/20 focus-within:ring-1 focus-within:ring-primary/20 transition-all shadow-sm">
      <div className="flex items-center gap-2 mb-2 font-semibold text-foreground">
        {icon}
        {title}
      </div>
      <Textarea 
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-transparent border-none shadow-none resize-none focus-visible:ring-0 px-0 placeholder:text-muted-foreground/50 min-h-[80px]"
      />
    </div>
  );
}
