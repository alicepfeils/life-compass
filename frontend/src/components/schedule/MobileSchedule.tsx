import { useState } from "react";
import { ScheduleEvent, WEEKDAYS, EVENT_COLORS } from "@/types/planner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";

interface Props {
  events: ScheduleEvent[];
  onAdd: (e: Omit<ScheduleEvent, "id">) => void;
  onUpdate: (id: string, e: Partial<ScheduleEvent>) => void;
  onDelete: (id: string) => void;
}

export default function MobileSchedule({ events, onAdd, onDelete }: Props) {
  const [activeDay, setActiveDay] = useState(WEEKDAYS[1]); // Default Monday
  
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [tempText, setTempText] = useState("");
  const [tempStart, setTempStart] = useState("08");
  const [tempEnd, setTempEnd] = useState("09");
  
  const handleAddNew = () => {
    setTempText("");
    setTempStart("08");
    setTempEnd("09");
    setIsDialogOpen(true);
  };

  const dayEvents = events.filter(e => e.day === activeDay).sort((a,b) => a.startHour - b.startHour);

  return (
    <div className="w-full flex flex-col gap-4 max-w-sm mx-auto animate-fade-in">
      {/* Day Selector */}
      <div className="flex overflow-x-auto gap-2 pb-2 custom-scrollbar snap-x">
        {WEEKDAYS.map(day => (
          <button 
            key={day} 
            onClick={() => setActiveDay(day)}
            className={`px-4 py-3 rounded-2xl text-sm font-semibold whitespace-nowrap snap-center transition-all ${
              activeDay === day ? "bg-primary text-primary-foreground shadow-md scale-105" : "bg-card text-foreground border border-border"
            }`}
          >
            {day.substring(0,3)}
          </button>
        ))}
      </div>

      {/* Events List */}
      <div className="flex-1 space-y-3 mt-2">
        {dayEvents.length === 0 ? (
          <div className="text-center p-8 text-muted-foreground bg-muted/20 rounded-2xl border border-dashed text-sm">
            No events scheduled for {activeDay}.
          </div>
        ) : (
          dayEvents.map(event => (
            <div key={event.id} className="card-soft p-4 flex justify-between items-center animate-fade-in-up hover-lift shadow-sm bg-background border" style={{borderLeft: `5px solid ${event.color}`}}>
              <div className="pl-1">
                <p className="font-bold text-foreground leading-none mb-1 text-[15px]">{event.text}</p>
                <p className="text-sm text-muted-foreground font-medium">{event.startHour}:00 - {event.endHour}:00</p>
              </div>
              <Button size="sm" variant="ghost" className="text-destructive hover:bg-destructive/10 hover:text-destructive h-8 px-2" onClick={() => onDelete(event.id)}>Clear</Button>
            </div>
          ))
        )}

        <Button onClick={handleAddNew} className="w-full h-12 shadow-sm rounded-xl mt-4 bg-primary text-primary-foreground font-semibold">
          <Plus className="w-5 h-5 mr-2 stroke-[3]" /> Add Activity
        </Button>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="w-[90vw] max-w-md rounded-2xl p-6" style={{ top: '30%' }}>
           <DialogHeader>
             <DialogTitle className="text-xl">New Activity for {activeDay}</DialogTitle>
           </DialogHeader>
           <div className="space-y-5 py-4">
             <div className="space-y-2">
               <Label className="font-semibold text-muted-foreground">Activity Name</Label>
               <Input value={tempText} onChange={e => setTempText(e.target.value)} placeholder="e.g. Deep Work, Gym" className="h-12 bg-muted/50 border-transparent focus-visible:ring-primary/30" />
             </div>
             <div className="flex gap-4">
                <div className="flex-1 space-y-2">
                  <Label className="font-semibold text-muted-foreground">Start Time (0-23)</Label>
                  <Input type="number" min={0} max={23} value={tempStart} onChange={e => setTempStart(e.target.value)} className="h-12" />
                </div>
                <div className="flex-1 space-y-2">
                  <Label className="font-semibold text-muted-foreground">End Time (1-24)</Label>
                  <Input type="number" min={1} max={24} value={tempEnd} onChange={e => setTempEnd(e.target.value)} className="h-12" />
                </div>
             </div>
           </div>
           <Button className="w-full h-12 text-md font-semibold mt-2" onClick={() => {
              onAdd({
                day: activeDay,
                startHour: parseInt(tempStart) || 8,
                endHour: parseInt(tempEnd) || 9,
                text: tempText || "Activity",
                color: EVENT_COLORS[Math.floor(Math.random() * EVENT_COLORS.length)]
              });
              setIsDialogOpen(false);
           }}>Add to Schedule</Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
