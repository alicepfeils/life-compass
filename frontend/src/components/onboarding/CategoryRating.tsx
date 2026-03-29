import { LifeCategory } from "@/types/planner";
import { useEffect } from "react";

interface Props {
  categories: LifeCategory[];
  ratings: Record<string, number>;
  onChange: (ratings: Record<string, number>) => void;
  setCanProceed: (can: boolean) => void;
}

export default function CategoryRating({ categories, ratings, onChange, setCanProceed }: Props) {
  useEffect(() => {
    const allRated = categories.every(cat => ratings[cat.id] !== undefined);
    setCanProceed(allRated);
  }, [categories, ratings, setCanProceed]);

  const setRating = (catId: string, val: number) => {
    onChange({ ...ratings, [catId]: val });
  };

  if (categories.length === 0) return <p className="text-center text-muted-foreground">No categories selected.</p>;

  return (
    <div className="space-y-6 w-full animate-slide-in-right">
      {categories.map((cat, i) => {
        const currentVal = ratings[cat.id];
        return (
          <div key={cat.id} className="card-elevated p-4 flex flex-col gap-3" style={{ animationDelay: `${i * 50}ms` }}>
            <div className="flex justify-between items-center px-1">
              <span className="font-semibold text-foreground">{cat.name}</span>
              <span className="text-sm text-muted-foreground font-mono bg-muted px-2 py-1 rounded-md">
                {currentVal !== undefined ? `${currentVal} / 10` : "- / 10"}
              </span>
            </div>
            <div className="flex justify-between gap-1 sm:gap-2">
              {[0,1,2,3,4,5,6,7,8,9,10].map(val => (
                <button
                  key={val}
                  onClick={() => setRating(cat.id, val)}
                  className={`flex-1 h-10 sm:h-12 rounded-lg text-sm transition-all duration-200 ${
                    currentVal === val
                      ? "bg-primary text-primary-foreground scale-105 shadow-md font-bold"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {val}
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
