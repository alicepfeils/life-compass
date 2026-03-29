import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RTCooltip, ResponsiveContainer } from "recharts";
import { format, subDays } from "date-fns";

const mockHabitData = Array.from({ length: 7 }).map((_, i) => ({
  date: format(subDays(new Date(), 6 - i), 'MMM dd'),
  score: Math.floor(Math.random() * 60) + 40
}));

export default function MyJourney() {
  return (
    <div className="space-y-8 fade-in max-w-4xl mx-auto w-full">
      <header className="border-b pb-4">
        <h1 className="text-3xl font-bold">My Journey</h1>
        <p className="text-muted-foreground mt-1">Historical data and analytical trends over time.</p>
      </header>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Habit Completion Trend */}
        <section className="card-elevated p-6 space-y-4 flex flex-col h-full min-h-[300px]">
          <div>
            <h2 className="text-lg font-semibold text-primary">Habit Consistency (Last 7 Days)</h2>
            <p className="text-sm text-muted-foreground">Percentage of daily habits completed.</p>
          </div>
          <div className="flex-1 w-full pt-4 min-h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockHabitData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="date" tick={{fontSize: 12, fill: "hsl(var(--muted-foreground))"}} axisLine={false} tickLine={false} />
                <YAxis tick={{fontSize: 12, fill: "hsl(var(--muted-foreground))"}} axisLine={false} tickLine={false} domain={[0, 100]} tickFormatter={(val) => `${val}%`} />
                <RTCooltip cursor={{fill: 'hsl(var(--muted)/0.5)'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 20px -2px rgba(0,0,0,0.1)' }} />
                <Bar dataKey="score" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Emotion Distribution (Mock Pie/List) */}
        <section className="card-elevated p-6 space-y-4 flex flex-col">
           <div>
            <h2 className="text-lg font-semibold text-primary">Top Emotions</h2>
            <p className="text-sm text-muted-foreground">Most frequently logged states this month.</p>
          </div>
          <div className="space-y-4 pt-4 flex-1 flex flex-col justify-center">
            {/* Mock Emotion Bars */}
            {[
              { label: 'Calm', val: 75, color: '#14B8A6' },
              { label: 'Joy', val: 60, color: '#F59E0B' },
              { label: 'Tiredness', val: 40, color: '#9CA3AF' }
            ].map((em, i) => (
               <div key={em.label} className="space-y-1.5 animate-slide-in-right" style={{animationDelay: `${i*100}ms`}}>
                 <div className="flex justify-between text-sm font-semibold">
                   <span>{em.label}</span>
                   <span className="text-muted-foreground">{em.val}%</span>
                 </div>
                 <div className="w-full h-3 bg-muted rounded-full overflow-hidden shadow-inner">
                   <div className="h-full rounded-full transition-all duration-1000 ease-out" style={{ width: `${em.val}%`, backgroundColor: em.color }} />
                 </div>
               </div>
            ))}
          </div>
        </section>
      </div>

      <section className="card-soft p-6 space-y-4 border border-transparent hover:border-muted transition-colors">
         <div>
          <h2 className="text-xl font-semibold">Long-Term Goals Overview</h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="bg-background border p-4 rounded-xl shadow-sm hover-lift">
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-2">Life Vision</h3>
            <p className="text-sm font-medium leading-relaxed">To build a sustainable routine that prioritizes mental health.</p>
          </div>
          <div className="bg-background border p-4 rounded-xl shadow-sm hover-lift" style={{animationDelay: '100ms'}}>
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-2">This Year</h3>
            <p className="text-sm font-medium leading-relaxed">Launch my unified startup platform and travel abroad.</p>
          </div>
           <div className="bg-background border p-4 rounded-xl shadow-sm hover-lift" style={{animationDelay: '200ms'}}>
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-2">This Month</h3>
            <p className="text-sm font-medium leading-relaxed">Consistent sleep schedule and completing execution code modules.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
