import { useAppContext } from "@/context/AppContext";
import { format } from "date-fns";
import { CheckCircle2, Circle, Pencil, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default function MyDay() {
  const { state } = useAppContext();
  const today = new Date();
  
  // Mocks anticipating backend data hookup
  const phrase = state.settings?.customPhrases?.[0] || "Every small step forward is progress worth celebrating.";
  const activeHabits = [{ id: "1", name: "Read 10 pages", done: false }, { id: "2", name: "Drink Water", done: true }];
  const dayGoals = state.goals?.day || "Finish laying out the My Day UI framework.";

  return (
    <div className="space-y-6 fade-in max-w-2xl mx-auto w-full">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-2 border-b">
        <div>
          <h1 className="text-3xl font-bold">My Day</h1>
          <p className="text-muted-foreground">{format(today, "EEEE, MMMM do")}</p>
        </div>
      </header>

      {/* Motivation Widget */}
      <div className="card-sage p-6 text-center italic text-sage-600 font-medium shadow-sm">
        "{phrase}"
      </div>

      {/* Routine Schedule Widget */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          Daily Routine
        </h2>
        <div className="card-elevated p-4 space-y-3">
          <div className="flex items-center gap-4 group hover:bg-muted/50 p-2 rounded-lg transition-colors cursor-pointer">
            <button className="text-muted-foreground hover:text-primary"><Circle className="w-5 h-5"/></button>
            <div className="flex-1">
              <p className="font-medium text-sm">08:00 - Deep Work</p>
            </div>
          </div>
          <div className="flex items-center gap-4 group hover:bg-muted/50 p-2 rounded-lg transition-colors cursor-pointer">
             <button className="text-primary"><CheckCircle2 className="w-5 h-5"/></button>
            <div className="flex-1">
              <p className="font-medium text-sm line-through text-muted-foreground">07:00 - Morning Run</p>
            </div>
          </div>
        </div>
      </section>

      {/* Habits Widget */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Habit Tracker</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {activeHabits.map((h, i) => (
             <div key={h.id} className="card-soft p-4 flex items-center justify-between transition-all hover-lift" style={{animationDelay: `${i*30}ms`}}>
                <span className={h.done ? "line-through text-muted-foreground" : "font-medium text-sm"}>{h.name}</span>
                <button className={h.done ? "text-primary" : "text-muted border border-muted-foreground/30 rounded-full w-5 h-5 flex items-center justify-center hover:border-primary"}>
                    {h.done ? <CheckCircle2 className="w-5 h-5" /> : null}
                </button>
             </div>
          ))}
        </div>
      </section>

      <div className="grid sm:grid-cols-2 gap-6 pt-4">
        {/* Day Goals */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            Target Focus
          </h2>
          <div className="bg-muted/50 p-4 rounded-xl text-sm min-h-[100px] text-muted-foreground whitespace-pre-wrap relative group border border-transparent hover:border-border transition-colors">
             {dayGoals}
             <Button variant="ghost" size="icon" className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
               <Pencil className="w-4 h-4" />
             </Button>
          </div>
        </section>

        {/* Emotions Stub */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            Emotion Log
          </h2>
          <div className="card-soft p-4 flex flex-col items-center justify-center min-h-[100px] text-center gap-2">
            <AlertCircle className="w-6 h-6 text-muted-foreground/50" />
            <p className="text-sm text-muted-foreground">How are you feeling?</p>
            <Button variant="outline" size="sm" className="mt-1 shadow-sm">Log Emotion</Button>
          </div>
        </section>
      </div>

      <section className="space-y-3 pt-4">
        <h2 className="text-xl font-semibold">Daily Notes</h2>
        <Textarea 
          className="min-h-[150px] shadow-sm bg-card resize-y" 
          placeholder="Reflect on your day, write down any important thoughts..."
        />
      </section>

      <div className="flex justify-end pt-4">
        <Button className="w-full sm:w-auto px-8 h-12 shadow-md">Save Day Log</Button>
      </div>
    </div>
  );
}
