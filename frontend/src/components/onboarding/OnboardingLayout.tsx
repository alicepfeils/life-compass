import { motion, AnimatePresence } from "framer-motion";
import { Leaf } from "lucide-react";

interface Props {
  currentStep: number;
  totalSteps: number;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export default function OnboardingLayout({ currentStep, totalSteps, title, subtitle, children }: Props) {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="h-16 border-b border-border/10 flex items-center px-4 max-w-4xl mx-auto w-full justify-between fade-in">
        <div className="flex items-center gap-2 text-primary font-semibold">
          <Leaf className="w-5 h-5 text-primary" />
          Life Planner
        </div>
        <div className="text-sm text-muted-foreground font-medium">
          Step {currentStep} of {totalSteps}
        </div>
      </header>

      {/* Progress Bar */}
      <div className="w-full h-1 bg-muted">
        <motion.div
          className="h-full bg-primary"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        />
      </div>

      <main className="flex-1 flex flex-col items-center p-4 py-8 sm:py-12">
        <div className="w-full max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              className="space-y-6"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
            >
              <div className="text-center space-y-2 mb-8">
                <h1 className="text-2xl sm:text-3xl font-bold">{title}</h1>
                {subtitle && <p className="text-muted-foreground">{subtitle}</p>}
              </div>

              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
