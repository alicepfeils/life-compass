import { useEffect } from "react";
import { Label } from "@/components/ui/label";

interface Props {
  modules: string[];
  onChange: (modules: string[]) => void;
  setCanProceed: (can: boolean) => void;
}

export default function DashboardSetup({ modules, onChange, setCanProceed }: Props) {
  useEffect(() => { setCanProceed(true); }, [setCanProceed]);

  const toggleModule = (id: string) => {
    if (modules.includes(id)) onChange(modules.filter(m => m !== id));
    else onChange([...modules, id]);
  };

  const MY_DAY_MODULES = [
    { id: "phrase", label: "Motivational Phrase" },
    { id: "schedule", label: "Daily Schedule" },
    { id: "habits", label: "Habit Tracker" },
    { id: "emotions", label: "Emotion Log" },
    { id: "notes", label: "General Notes" },
    { id: "dayGoals", label: "Daily Goals" }
  ];

  return (
    <div className="w-full space-y-4">
      <h3 className="font-semibold border-b pb-2 text-primary">My Day Desktop Modules</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {MY_DAY_MODULES.map((mod, i) => (
          <Label 
            key={mod.id} 
            htmlFor={mod.id}
            className="flex items-center justify-between p-4 card-soft bg-background border border-transparent hover:border-border cursor-pointer transition-all hover-lift"
            style={{animationDelay:`${i*30}ms`}}
          >
            <span>{mod.label}</span>
            <input 
              type="checkbox"
              id={mod.id} 
              checked={modules.includes(mod.id)} 
              onChange={() => toggleModule(mod.id)}
              className="w-5 h-5 accent-primary cursor-pointer border-input rounded-md"
            />
          </Label>
        ))}
      </div>
    </div>
  );
}
