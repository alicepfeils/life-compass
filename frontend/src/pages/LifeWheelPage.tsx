import LifeWheelChart from "@/components/charts/LifeWheelChart";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

export default function LifeWheelPage() {
  const dummyHistoryData = {
    label: "Current Balance",
    color: "hsl(var(--primary))",
    fillOpacity: 0.3,
    data: {
      "Health": 8, "Career": 7, "Friends": 9, "Creativity": 5, "Spirituality": 6, "Social Life": 8
    }
  };

  return (
    <div className="space-y-6 fade-in max-w-4xl mx-auto w-full">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-2 border-b">
        <div>
          <h1 className="text-3xl font-bold">Life Wheel Map</h1>
          <p className="text-muted-foreground mt-1">Re-evaluate your balance and monitor shape improvements.</p>
        </div>
        <Button className="mt-4 sm:mt-0 shadow-md font-semibold px-6 border border-primary/20 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground min-h-[44px]">
          Re-Rate My Life
        </Button>
      </header>

      <section className="card-soft p-2 sm:p-6 w-full max-w-2xl mx-auto overflow-hidden">
        <LifeWheelChart dataSets={[dummyHistoryData]} />
      </section>

      <section className="pt-6">
        <h2 className="text-xl font-semibold mb-4 text-primary">Historical Check-Ins</h2>
        <div className="space-y-3">
           <div className="p-4 border bg-card flex justify-between items-center rounded-xl hover:bg-muted/80 cursor-pointer transition-colors shadow-sm animate-fade-in-up">
              <div>
                <p className="font-semibold text-foreground text-[15px]">September 24, 2026</p>
                <p className="text-xs text-muted-foreground mt-1 font-mono bg-muted inline-block px-2 py-0.5 rounded-md">Avg Score: 7.1 / 10</p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
           </div>
           <div className="p-4 border bg-card flex justify-between items-center rounded-xl hover:bg-muted/80 cursor-pointer transition-colors shadow-sm animate-fade-in-up" style={{animationDelay: '50ms'}}>
              <div>
                <p className="font-semibold text-foreground text-[15px]">August 12, 2026</p>
                <p className="text-xs text-muted-foreground mt-1 font-mono bg-muted inline-block px-2 py-0.5 rounded-md">Avg Score: 6.8 / 10</p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
           </div>
        </div>
      </section>
    </div>
  );
}
