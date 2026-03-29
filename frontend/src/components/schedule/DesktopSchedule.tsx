import { useState } from "react";
import { ScheduleEvent, WEEKDAYS, EVENT_COLORS } from "@/types/planner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface Props {
  events: ScheduleEvent[];
  onAdd: (e: Omit<ScheduleEvent, "id">) => void;
  onUpdate: (id: string, e: Partial<ScheduleEvent>) => void;
  onDelete: (id: string) => void;
}

export default function DesktopSchedule({ events, onAdd, onUpdate, onDelete }: Props) {
  const [selectedEvent, setSelectedEvent] = useState<ScheduleEvent | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [tempText, setTempText] = useState("");

  const handleCellClick = (day: string, hour: number) => {
    const existing = events.find(e => e.day === day && e.startHour === hour);
    if (existing) {
      setSelectedEvent(existing);
      setTempText(existing.text);
      setIsDialogOpen(true);
      return;
    }

    onAdd({
      day,
      startHour: hour,
      endHour: hour + 1,
      text: "New Event",
      color: EVENT_COLORS[Math.floor(Math.random() * EVENT_COLORS.length)]
    });
  };

  const handleSaveEvent = () => {
    if (selectedEvent) {
      onUpdate(selectedEvent.id, { text: tempText });
    }
    setIsDialogOpen(false);
  };

  const handleDeleteEvent = () => {
    if (selectedEvent) {
      onDelete(selectedEvent.id);
    }
    setIsDialogOpen(false);
  };

  return (
    <div className="card-elevated overflow-hidden border border-border bg-card shadow-sm w-full select-none animate-fade-in">
      <div className="grid grid-cols-8 border-b border-border bg-muted/30">
        <div className="p-3 text-center text-xs font-semibold text-muted-foreground w-16">Time</div>
        {WEEKDAYS.map(day => (
          <div key={day} className="p-3 text-center text-sm font-semibold border-l border-border">{day.substring(0, 3)}</div>
        ))}
      </div>

      <div className="relative h-[600px] overflow-y-auto custom-scrollbar">
        <div className="grid grid-cols-8 h-[1440px] relative"> 
          {/* Time Column */}
          <div className="relative border-r border-border bg-background">
            {Array.from({ length: 24 }).map((_, i) => (
              <div key={i} className="absolute w-full flex items-start justify-center text-xs text-muted-foreground pt-1" style={{ top: `${i * 60}px`, height: '60px' }}>
                {i}:00
              </div>
            ))}
          </div>

          {/* Day Columns */}
          {WEEKDAYS.map((day) => (
            <div key={day} className="relative border-r border-border cursor-pointer group hover:bg-muted/10" onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const y = e.clientY - rect.top;
              const hour = Math.floor(y / 60);
              if (e.target === e.currentTarget || (e.target as HTMLElement).classList.contains('grid-lines')) {
                handleCellClick(day, hour);
              }
            }}>
              {/* Grid Lines */}
              <div className="absolute inset-0 pointer-events-none grid-lines">
                {Array.from({ length: 24 }).map((_, i) => (
                  <div key={i} className="border-b border-border/30 w-full" style={{ height: '60px' }} />
                ))}
              </div>

              {/* Render Events */}
              {events.filter(e => e.day === day).map(event => (
                <div 
                  key={event.id}
                  onClick={(e) => { e.stopPropagation(); setSelectedEvent(event); setTempText(event.text); setIsDialogOpen(true); }}
                  className="absolute left-1 right-1 rounded-md overflow-hidden text-xs shadow-sm shadow-black/10 hover:ring-2 ring-primary/50 transition-shadow px-2 py-1 leading-tight flex flex-col cursor-pointer"
                  style={{
                    top: `${event.startHour * 60}px`,
                    height: `${(event.endHour - event.startHour) * 60}px`,
                    backgroundColor: event.color,
                    color: '#fff',
                  }}
                >
                  <span className="font-semibold block truncate drop-shadow-sm">{event.text}</span>
                  <span className="opacity-90 block text-[10px]">{event.startHour}:00 - {event.endHour}:00</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        {/* We use an arbitrary inline style top injection or allow Shadcn config to handle Modal stacking */}
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Schedule ({selectedEvent?.startHour}:00 - {selectedEvent?.endHour}:00)</DialogTitle>
          </DialogHeader>
          <div className="py-4">
             <Input 
                value={tempText} 
                onChange={(e) => setTempText(e.target.value)} 
                placeholder="What are you doing?"
                autoFocus 
             />
          </div>
          <DialogFooter className="flex justify-between w-full sm:justify-between items-center space-x-0">
            <Button variant="destructive" onClick={handleDeleteEvent}>Delete</Button>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleSaveEvent}>Save</Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
