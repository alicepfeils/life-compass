import { useState } from "react";
import OnboardingLayout from "./OnboardingLayout";
import { Button } from "@/components/ui/button";
import { useAppContext } from "@/context/AppContext";
import { 
  apiUpdateProfile, 
  apiCreateLifeWheel, 
  apiCreateHabit, 
  apiCreateScheduleEvent 
} from "@/lib/api";

import CategorySelection from "./CategorySelection";
import CategoryRating from "./CategoryRating";
import LifeWheelView from "./LifeWheelView";
import GoalsSetup from "./GoalsSetup";
import EmotionsSetup from "./EmotionsSetup";
import HabitsSetup from "./HabitsSetup";
import WeeklyScheduleSetup from "./WeeklyScheduleSetup";
import MotivationSetup from "./MotivationSetup";
import DashboardSetup from "./DashboardSetup";
import { LifeCategory, Goals as GoalsType, Emotion, Habit, ScheduleEvent } from "@/types/planner";

export default function OnboardingWizard() {
  const { updateState } = useAppContext();
  const [step, setStep] = useState(1);
  const [canProceed, setCanProceed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const totalSteps = 9;

  // Local State to collect onboarding data
  const [selectedCategories, setSelectedCategories] = useState<LifeCategory[]>([]);
  const [categoryRatings, setCategoryRatings] = useState<Record<string, number>>({});
  const [goals, setGoals] = useState<GoalsType>({ life: "", year: "", month: "", day: "" });
  const [selectedEmotions, setSelectedEmotions] = useState<Emotion[]>([]);
  const [habits, setHabits] = useState<Habit[]>([]);
  const [events, setEvents] = useState<ScheduleEvent[]>([]);
  const [phraseType, setPhraseType] = useState<"predefined" | "custom">("predefined");
  const [customPhrases, setCustomPhrases] = useState<string[]>([]);
  const [modules, setModules] = useState<string[]>(["phrase", "schedule", "habits", "emotions", "notes", "dayGoals"]);

  const handleNext = async () => {
    if (step === totalSteps) {
      setIsSubmitting(true);
      try {
        // 1. Mark onboarding as complete and save settings/goals
        const profile = await apiUpdateProfile({
          onboarding_complete: true,
          selected_categories: selectedCategories.map(c => c.id),
          goals,
          settings: {
            phrase_source: phraseType,
            custom_phrases: customPhrases,
            my_day_modules: modules,
            my_journey_modules: ["lifeWheel", "emotionCharts", "habitCharts", "goals"]
          }
        });

        // 2. Save initial Life Wheel snapshot
        await apiCreateLifeWheel(categoryRatings);

        // 3. Save initial habits
        for (const h of habits.filter(h => h.name.trim())) {
          await apiCreateHabit(h.name, h.measurementType);
        }

        // 4. Save initial schedule events
        for (const e of events) {
          await apiCreateScheduleEvent({
            day: e.day,
            start_hour: e.startHour,
            end_hour: e.endHour,
            text: e.text,
            color: e.color
          });
        }

        // 5. Update Global Context to trigger App.tsx redirect
        updateState({
          onboardingComplete: true,
          selectedCategories: profile.selected_categories,
          goals: profile.goals,
          settings: profile.settings
        });
      } catch (err) {
        console.error("Onboarding submission failed:", err);
      } finally {
        setIsSubmitting(false);
      }
    } else {
      setStep(s => Math.min(s + 1, totalSteps));
    }
  };

  const handleBack = () => setStep(s => Math.max(s - 1, 1));

  const stepsData = [
    { title: "Build Your Life Wheel", subtitle: "Select the categories you want to monitor in your life to build your Life Wheel." },
    { title: "Rate Your Life", subtitle: "From 0 to 10, how do you rate each aspect of your life today?" },
    { title: "My Life Wheel", subtitle: "This is your current life balance. The closer to the edge, the more satisfied you are in that area." },
    { title: "Set Your Goals", subtitle: "Define what you want to achieve. All fields are optional." },
    { title: "How Are You Feeling?", subtitle: "Select any emotions you're experiencing right now. This is optional." },
    { title: "Track Your Habits", subtitle: "Define habits you want to track daily. Empty fields will be ignored." },
    { title: "Weekly Schedule", subtitle: "Build your weekly routine. Click and drag to create events." },
    { title: "Daily Motivation", subtitle: "Choose where your daily motivational phrase comes from." },
    { title: "Customize Your Dashboard", subtitle: "Choose which modules appear on your daily and progress pages." }
  ];

  const currentStepData = stepsData[step - 1];

  const renderStep = () => {
    switch (step) {
      case 1:
        return <CategorySelection selected={selectedCategories} onChange={setSelectedCategories} setCanProceed={setCanProceed} />;
      case 2:
        return <CategoryRating categories={selectedCategories} ratings={categoryRatings} onChange={setCategoryRatings} setCanProceed={setCanProceed} />;
      case 3:
        return <LifeWheelView categories={selectedCategories} ratings={categoryRatings} setCanProceed={setCanProceed} />;
      case 4:
        return <GoalsSetup goals={goals} onChange={setGoals} setCanProceed={setCanProceed} />;
      case 5:
        return <EmotionsSetup selectedEmotions={selectedEmotions} onChange={setSelectedEmotions} setCanProceed={setCanProceed} />;
      case 6:
        return <HabitsSetup habits={habits} onChange={setHabits} setCanProceed={setCanProceed} />;
      case 7:
        return <WeeklyScheduleSetup events={events} onChange={setEvents} setCanProceed={setCanProceed} />;
      case 8:
        return <MotivationSetup type={phraseType} customPhrases={customPhrases} onChange={(t, p) => { setPhraseType(t); setCustomPhrases(p); }} setCanProceed={setCanProceed} />;
      case 9:
        return <DashboardSetup modules={modules} onChange={setModules} setCanProceed={setCanProceed} />;
      default:
        return <div className="card-elevated p-12 text-center text-muted-foreground w-full">Implementation for Step {step} is pending.</div>;
    }
  };

  return (
    <OnboardingLayout 
      currentStep={step} 
      totalSteps={totalSteps} 
      title={currentStepData.title} 
      subtitle={currentStepData.subtitle}
    >
      <div className="flex flex-col items-center justify-center min-h-[300px] w-full relative">
        {renderStep()}
        
        <div className="flex gap-4 mt-8 w-full pt-6 border-t border-border/40">
          <Button variant="outline" className="w-1/3" onClick={handleBack} disabled={step === 1 || isSubmitting}>Back</Button>
          <Button className="flex-1" onClick={handleNext} disabled={!canProceed || isSubmitting}>
            {step === totalSteps ? (isSubmitting ? "Finishing..." : "Get Started") : "Next"}
          </Button>
        </div>
      </div>
    </OnboardingLayout>
  );
}
