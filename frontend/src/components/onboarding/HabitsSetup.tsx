import { useEffect } from "react";
import { Habit } from "@/types/planner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Trash2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  habits: Habit[];
  onChange: (habits: Habit[]) => void;
  setCanProceed: (can: boolean) => void;
}

export default function HabitsSetup({ habits, onChange, setCanProceed }: Props) {
  useEffect(() => { setCanProceed(true); }, [setCanProceed]);

  const addHabit = () => {
    onChange([...habits, { id: Date.now().toString(), name: "", measurementType: "yesno" }]);
  };

  const updateHabit = (id: string, field: keyof Habit, val: string) => {
    onChange(habits.map(h => h.id === id ? { ...h, [field]: val } : h));
  };

  const removeHabit = (id: string) => {
    onChange(habits.filter(h => h.id !== id));
  };

  return (
    <div className="space-y-4 w-full">
      {habits.map((habit, i) => (
        <div key={habit.id} className="flex flex-col sm:flex-row gap-3 p-4 bg-card border rounded-xl animate-fade-in-up" style={{animationDelay:`${i*50}ms`}}>
          <div className="flex-1 space-y-2">
            <Label>Habit Name</Label>
            <Input 
              placeholder="e.g. Read 10 Pages, Drink Water..." 
              value={habit.name} 
              onChange={e => updateHabit(habit.id, 'name', e.target.value)} 
            />
          </div>
          <div className="w-full sm:w-[150px] space-y-2">
            <Label>Type</Label>
            <select 
              value={habit.measurementType}
              onChange={e => updateHabit(habit.id, 'measurementType', e.target.value)}
              className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="yesno">Yes / No</option>
              <option value="time">Time</option>
              <option value="number">Numeric</option>
            </select>
          </div>
          <div className="flex items-end pb-1 mt-4 sm:mt-0">
            <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10 w-full sm:w-10" onClick={() => removeHabit(habit.id)}>
              <Trash2 className="w-5 h-5 mx-auto" />
            </Button>
          </div>
        </div>
      ))}

      <Button variant="outline" className="w-full h-12 border-dashed" onClick={addHabit}>
        <Plus className="w-5 h-5 mr-2" /> Add Habit Tracker
      </Button>
    </div>
  );
}
