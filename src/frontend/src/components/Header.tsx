import { Package } from "lucide-react";
import type { UserProfile } from "../types";

interface HeaderProps {
  profile: UserProfile | null;
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
}

export function Header({ profile }: HeaderProps) {
  const driverName = profile?.name || "Driver";

  return (
    <header
      className="bg-card border-b border-border shadow-sm sticky top-0 z-20"
      data-ocid="app-header"
    >
      <div className="px-4 py-3">
        {/* Company branding row */}
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-sm">
              <Package className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="text-xs font-semibold text-muted-foreground tracking-widest uppercase">
              Shaant Infosystem
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center">
              <span className="text-xs font-bold text-primary">
                {driverName.charAt(0).toUpperCase()}
              </span>
            </div>
          </div>
        </div>

        {/* Greeting row */}
        <div className="mt-1">
          <p className="text-xs text-muted-foreground">{getGreeting()},</p>
          <h1 className="text-lg font-bold font-display text-foreground leading-tight">
            {driverName}!
          </h1>
        </div>
      </div>
    </header>
  );
}
