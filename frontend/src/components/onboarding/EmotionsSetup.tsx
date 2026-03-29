import { Check } from "lucide-react";
import { Emotion, EMOTION_COLORS } from "@/types/planner";
import { useEffect } from "react";

interface Props {
  selectedEmotions: Emotion[];
  onChange: (emotions: Emotion[]) => void;
  setCanProceed: (can: boolean) => void;
}

const emotionList: Emotion[] = Object.keys(EMOTION_COLORS) as Emotion[];

export default function EmotionsSetup({ selectedEmotions, onChange, setCanProceed }: Props) {
  useEffect(() => {
    setCanProceed(true); // Optional
  }, [setCanProceed]);

  const toggleEmotion = (em: Emotion) => {
    if (selectedEmotions.includes(em)) {
      onChange(selectedEmotions.filter(e => e !== em));
    } else {
      onChange([...selectedEmotions, em]);
    }
  };

  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {emotionList.map((em, i) => {
        const isSelected = selectedEmotions.includes(em);
        return (
          <button
            key={em}
            onClick={() => toggleEmotion(em)}
            className={`px-4 py-2 rounded-full border-2 text-sm font-medium transition-all duration-300 hover-lift capitalize ${
              isSelected ? "text-primary-foreground shadow-md scale-105" : "bg-card text-foreground hover:bg-muted"
            }`}
            style={{ 
              borderColor: EMOTION_COLORS[em],
              backgroundColor: isSelected ? EMOTION_COLORS[em] : undefined,
              animationDelay: `${i * 20}ms`
            }}
          >
            {em} {isSelected && <Check className="w-4 h-4 inline ml-1 drop-shadow-sm" />}
          </button>
        );
      })}
    </div>
  );
}
