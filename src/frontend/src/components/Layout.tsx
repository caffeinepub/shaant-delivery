import { useState } from "react";
import type { ActiveTab } from "../types";
import type { UserProfile } from "../types";
import { BottomNav } from "./BottomNav";
import { Header } from "./Header";

interface LayoutProps {
  profile: UserProfile | null;
  pendingCount?: number;
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  children: React.ReactNode;
}

export function Layout({
  profile,
  pendingCount,
  activeTab,
  onTabChange,
  children,
}: LayoutProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col max-w-md mx-auto">
      <Header profile={profile} />
      <main className="flex-1 overflow-y-auto pb-20">{children}</main>
      <BottomNav
        active={activeTab}
        onChange={onTabChange}
        pendingCount={pendingCount}
      />
    </div>
  );
}

export { useState };
