import React, { createContext, useContext, useState, useEffect } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { AppState } from '../types/planner';
import { apiLogin, apiGetProfile } from '../lib/api';

interface AppContextType {
  user: User | null;
  loading: boolean;
  state: AppState;
  updateState: (newState: Partial<AppState>) => void;
}

const defaultState: AppState = {
  onboardingComplete: false,
  selectedCategories: [],
  lifeWheelHistory: [],
  goals: { life: "", year: "", month: "", day: "" },
  emotions: [],
  habits: [],
  habitRecords: [],
  weeklyScheduleEvents: [],
  dailyRecords: {},
  settings: {
    phraseSource: "predefined",
    customPhrases: [],
    myDayModules: ["phrase", "schedule", "habits", "emotions", "notes", "dayGoals"],
    myJourneyModules: ["lifeWheel", "emotionCharts", "habitCharts", "goals"]
  }
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [state, setState] = useState<AppState>(defaultState);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      
      if (currentUser) {
        setLoading(true);
        try {
          // Complete Auth Validation: Sync with FastAPI
          const profile = await apiLogin();
          updateState({
            onboardingComplete: profile.onboarding_complete,
            selectedCategories: profile.selected_categories,
            goals: profile.goals,
            settings: profile.settings
          });
        } catch (error) {
          console.error("Backend sync failed:", error);
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, []);

  const updateState = (newState: Partial<AppState>) => {
    setState(prev => ({ ...prev, ...newState }));
  };

  return (
    <AppContext.Provider value={{ user, loading, state, updateState }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
