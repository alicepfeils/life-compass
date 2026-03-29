import { useEffect, useState } from "react";
import { Textarea } from "@/components/ui/textarea";

interface Props {
  type: "predefined" | "custom";
  customPhrases: string[];
  onChange: (type: "predefined" | "custom", phrases: string[]) => void;
  setCanProceed: (can: boolean) => void;
}

export default function MotivationSetup({ type, customPhrases, onChange, setCanProceed }: Props) {
  const [text, setText] = useState(customPhrases.join("\n"));
  
  useEffect(() => { setCanProceed(true); }, [setCanProceed]);

  return (
    <div className="w-full space-y-6">
      <div className="flex gap-4 p-1 bg-muted rounded-xl">
        <button 
          onClick={() => onChange("predefined", customPhrases)}
          className={`flex-1 py-3 text-sm font-medium rounded-lg transition-all ${type === "predefined" ? "bg-background shadow-sm text-primary" : "text-muted-foreground hover:text-foreground"}`}
        >
          Curated Quotes
        </button>
        <button 
          onClick={() => onChange("custom", customPhrases)}
          className={`flex-1 py-3 text-sm font-medium rounded-lg transition-all ${type === "custom" ? "bg-background shadow-sm text-primary" : "text-muted-foreground hover:text-foreground"}`}
        >
          My Custom Phrases
        </button>
      </div>

      {type === "custom" && (
        <div className="space-y-2 animate-fade-in-up">
          <p className="text-sm text-muted-foreground">Enter your custom phrases, one per line.</p>
          <Textarea 
            value={text}
            onChange={e => {
              setText(e.target.value);
              onChange("custom", e.target.value.split("\n").filter(Boolean));
            }}
            className="min-h-[200px]"
            placeholder={"I am capable.\nToday is a great day.\nBreathe deeply."}
          />
        </div>
      )}
      
      {type === "predefined" && (
        <div className="p-6 text-center card-elevated bg-card/50">
          <p className="italic text-muted-foreground">"Every small step forward is progress worth celebrating."</p>
          <p className="text-xs text-muted-foreground mt-4 uppercase tracking-wider font-semibold">PREVIEW</p>
        </div>
      )}
    </div>
  );
}
