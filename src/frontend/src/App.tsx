import { Skeleton } from "@/components/ui/skeleton";
import { useState } from "react";
import { Layout } from "./components/Layout";
import { useAuth } from "./hooks/useAuth";
import { useUserProfile } from "./hooks/useDeliveries";
import { useMyDeliveriesByStatus } from "./hooks/useDeliveries";
import LoginPage from "./pages/LoginPage";
import type { ActiveTab } from "./types";

import CompletedDeliveriesPage from "./pages/CompletedDeliveriesPage";
// Lazy-loaded page components
import PendingDeliveriesPage from "./pages/PendingDeliveriesPage";
import ProfilePage from "./pages/ProfilePage";

function AppShell() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("pending");
  const { data: profile } = useUserProfile();
  const { data: pendingDeliveries } = useMyDeliveriesByStatus("pending");
  const pendingCount = pendingDeliveries?.length ?? 0;

  return (
    <Layout
      profile={profile ?? null}
      pendingCount={pendingCount}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      {activeTab === "pending" && <PendingDeliveriesPage />}
      {activeTab === "completed" && <CompletedDeliveriesPage />}
      {activeTab === "profile" && <ProfilePage />}
    </Layout>
  );
}

function LoadingScreen() {
  return (
    <div className="min-h-screen bg-background flex flex-col max-w-md mx-auto">
      <div className="bg-card border-b border-border px-4 py-3">
        <div className="flex items-center gap-2 mb-2">
          <Skeleton className="w-8 h-8 rounded-lg" />
          <Skeleton className="w-32 h-3 rounded" />
        </div>
        <Skeleton className="w-20 h-3 rounded mb-1" />
        <Skeleton className="w-40 h-6 rounded" />
      </div>
      <div className="flex-1 p-4 space-y-3">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="w-full h-32 rounded-xl" />
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) return <LoadingScreen />;
  if (!isAuthenticated) return <LoginPage />;

  return <AppShell />;
}
