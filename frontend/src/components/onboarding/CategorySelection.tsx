import { Check } from "lucide-react";
import { CATEGORY_OPTIONS, LifeCategory } from "@/types/planner";
import { useEffect } from "react";

interface Props {
  selected: LifeCategory[];
  onChange: (categories: LifeCategory[]) => void;
  setCanProceed: (can: boolean) => void;
}

export default function CategorySelection({ selected, onChange, setCanProceed }: Props) {
  useEffect(() => {
    setCanProceed(selected.length >= 1);
  }, [selected, setCanProceed]);

  const toggleCategory = (catName: string) => {
    const isSelected = selected.some(c => c.name === catName);
    if (isSelected) {
      onChange(selected.filter(c => c.name !== catName));
    } else {
      onChange([...selected, { id: catName.toLowerCase().replace(/\s+/g, '-'), name: catName }]);
    }
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 w-full animate-fade-in-up">
      {CATEGORY_OPTIONS.map((cat, i) => {
        const isSelected = selected.some(c => c.name === cat);
        return (
          <div
            key={cat}
            onClick={() => toggleCategory(cat)}
            className={`relative overflow-hidden cursor-pointer p-4 rounded-xl border text-sm font-medium transition-all duration-300 hover-lift flex flex-col items-center justify-center text-center gap-2 h-24 ${
              isSelected 
                ? "bg-primary text-primary-foreground border-primary shadow-md" 
                : "bg-card text-foreground border-border hover:bg-muted"
            }`}
            style={{ animationDelay: `${i * 30}ms` }}
          >
            <span>{cat}</span>
            {isSelected && <Check className="w-5 h-5 absolute top-2 right-2 opacity-50" />}
          </div>
        );
      })}
    </div>
  );
}
