import { Button } from "@/components/ui/button";
import { User, Bell, Palette, LogOut, Database } from "lucide-react";

export default function Settings() {
  return (
    <div className="space-y-6 fade-in max-w-2xl mx-auto w-full">
      <header className="py-2 border-b">
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your account, modules, and application preferences.</p>
      </header>

      <div className="space-y-6">
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-primary">Account</h2>
          <div className="card-elevated divide-y divide-border overflow-hidden">
             <SettingsItem icon={<User className="w-5 h-5 text-muted-foreground" />} label="Profile Information" />
             <SettingsItem icon={<Database className="w-5 h-5 text-muted-foreground" />} label="Export Backups" />
             <SettingsItem icon={<LogOut className="w-5 h-5 text-destructive" />} label="Sign Out" textClass="text-destructive font-medium" />
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-primary">Preferences</h2>
          <div className="card-elevated divide-y divide-border overflow-hidden">
             <SettingsItem icon={<Palette className="w-5 h-5 text-muted-foreground" />} label="Theme Options" />
             <SettingsItem icon={<Bell className="w-5 h-5 text-muted-foreground" />} label="Notifications" />
          </div>
        </section>

        <section className="space-y-3 pt-4">
           <div className="card-soft p-6 flex flex-col items-center justify-center text-center">
             <h3 className="font-semibold mb-2">Re-configure App</h3>
             <p className="text-sm text-muted-foreground mb-4">Want to re-build your habits, change your My Day layout, or write new Custom Phrases?</p>
             <Button variant="outline" className="w-full sm:w-auto px-8 border-primary/50 text-foreground">Launch Setup Wizard</Button>
           </div>
        </section>
      </div>
    </div>
  );
}

function SettingsItem({ icon, label, textClass }: any) {
  return (
    <div className="flex items-center gap-3 p-4 hover:bg-muted/50 cursor-pointer transition-colors bg-card">
      {icon}
      <span className={`flex-1 text-sm ${textClass || ""}`}>{label}</span>
      <span className="text-muted-foreground">→</span>
    </div>
  )
}
