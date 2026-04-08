import { CheckCircle2, ClipboardList, User } from "lucide-react";
import type { ActiveTab } from "../types";

interface BottomNavProps {
  active: ActiveTab;
  onChange: (tab: ActiveTab) => void;
  pendingCount?: number;
}

const tabs: { id: ActiveTab; label: string; Icon: React.ElementType }[] = [
  { id: "pending", label: "Pending", Icon: ClipboardList },
  { id: "completed", label: "Completed", Icon: CheckCircle2 },
  { id: "profile", label: "Profile", Icon: User },
];

export function BottomNav({ active, onChange, pendingCount }: BottomNavProps) {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-30 bg-card border-t border-border"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0)" }}
      data-ocid="bottom-nav"
    >
      <div className="flex items-stretch">
        {tabs.map(({ id, label, Icon }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              onClick={() => onChange(id)}
              type="button"
              className={`flex-1 flex flex-col items-center justify-center py-3 gap-1 transition-colors duration-200 relative min-h-[56px] ${
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              data-ocid={`nav-tab-${id}`}
              aria-label={label}
              aria-selected={isActive}
            >
              {isActive && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full bg-primary" />
              )}
              <div className="relative">
                <Icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 2} />
                {id === "pending" &&
                  pendingCount !== undefined &&
                  pendingCount > 0 && (
                    <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center leading-none">
                      {pendingCount > 99 ? "99+" : pendingCount}
                    </span>
                  )}
              </div>
              <span
                className={`text-[10px] font-medium ${isActive ? "font-semibold" : ""}`}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
