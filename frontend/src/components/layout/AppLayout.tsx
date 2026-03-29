import { Outlet, NavLink } from "react-router-dom";
import { Sun, Compass, Target, Settings, Leaf } from "lucide-react";
import { motion } from "framer-motion";

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-lg border-b border-border/50 hidden sm:block">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-primary font-semibold text-xl">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Leaf className="w-5 h-5 text-primary" />
            </div>
            Life Planner
          </div>
          <nav className="flex items-center gap-6">
            <NavItem to="/my-day" icon={<Sun className="w-5 h-5" />} label="My Day" />
            <NavItem to="/my-journey" icon={<Compass className="w-5 h-5" />} label="My Journey" />
            <NavItem to="/life-wheel" icon={<Target className="w-5 h-5" />} label="Life Wheel" />
            <NavItem to="/settings" icon={<Settings className="w-5 h-5" />} label="Settings" />
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-6 pb-24 sm:pb-6">
        <Outlet />
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-t border-border/50 sm:hidden pb-safe">
        <div className="flex items-center justify-around h-16 px-2">
          <NavItem to="/my-day" icon={<Sun className="w-5 h-5" />} label="My Day" mobile />
          <NavItem to="/my-journey" icon={<Compass className="w-5 h-5" />} label="My Journey" mobile />
          <NavItem to="/life-wheel" icon={<Target className="w-5 h-5" />} label="Life Wheel" mobile />
          <NavItem to="/settings" icon={<Settings className="w-5 h-5" />} label="Settings" mobile />
        </div>
      </nav>
    </div>
  );
}

function NavItem({ to, icon, label, mobile = false }: { to: string, icon: React.ReactNode, label: string, mobile?: boolean }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `relative flex ${mobile ? 'flex-col justify-center flex-1 h-full' : 'flex-row'} items-center gap-1.5 px-3 py-2 rounded-xl transition-colors ${
          isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
        }`
      }
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <motion.div
              layoutId="nav-pill"
              className="absolute inset-0 bg-primary/10 rounded-xl"
              initial={false}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
          <div className="relative z-10">{icon}</div>
          <span className={`relative z-10 text-xs font-medium ${!mobile ? 'hidden sm:block' : ''}`}>
            {label}
          </span>
        </>
      )}
    </NavLink>
  );
}
