import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  CheckCircle2,
  Clock,
  LogOut,
  Package,
  TrendingUp,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { CompletionRateCard, StatsCard } from "../components/StatsCard";
import { useAuth } from "../hooks/useAuth";
import {
  useDeliveryStats,
  useSaveUserProfile,
  useUserProfile,
} from "../hooks/useDeliveries";

export default function ProfilePage() {
  const { logout } = useAuth();
  const { data: profile, isLoading: profileLoading } = useUserProfile();
  const { data: stats, isLoading: statsLoading } = useDeliveryStats();
  const { mutateAsync: saveProfile, isPending: saving } = useSaveUserProfile();

  const [editing, setEditing] = useState(false);
  const [nameInput, setNameInput] = useState("");

  const handleEditStart = () => {
    setNameInput(profile?.name ?? "");
    setEditing(true);
  };

  const handleSave = async () => {
    if (!nameInput.trim()) return;
    try {
      await saveProfile({ name: nameInput.trim() });
      toast.success("Profile updated!");
      setEditing(false);
    } catch {
      toast.error("Failed to save. Please try again.");
    }
  };

  const displayName = profile?.name || "Driver";

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-base font-bold font-display text-foreground">
        Profile
      </h2>

      {/* Driver profile card */}
      <div className="bg-card rounded-xl border border-border p-4">
        {profileLoading ? (
          <div className="flex items-center gap-3">
            <Skeleton className="w-14 h-14 rounded-full" />
            <div className="space-y-2 flex-1">
              <Skeleton className="w-32 h-4 rounded" />
              <Skeleton className="w-20 h-3 rounded" />
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0">
              <span className="text-2xl font-bold text-primary">
                {displayName.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              {editing ? (
                <div className="space-y-2">
                  <div className="space-y-1">
                    <Label htmlFor="name-input" className="text-xs">
                      Your Name
                    </Label>
                    <Input
                      id="name-input"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      className="h-9 rounded-lg text-sm"
                      placeholder="Enter your name"
                      data-ocid="name-input"
                      autoFocus
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      className="flex-1 h-8 text-xs rounded-lg"
                      onClick={handleSave}
                      disabled={saving || !nameInput.trim()}
                      data-ocid="save-name-btn"
                    >
                      {saving ? "Saving…" : "Save"}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 h-8 text-xs rounded-lg"
                      onClick={() => setEditing(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <p className="font-bold text-foreground font-display truncate">
                    {displayName}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Delivery Driver · Shaant Infosystem
                  </p>
                  <button
                    type="button"
                    onClick={handleEditStart}
                    className="text-xs text-primary font-medium mt-1 hover:underline"
                    data-ocid="edit-name-btn"
                  >
                    Edit name
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Completion rate dashboard card */}
      {statsLoading ? (
        <Skeleton className="h-32 rounded-xl" />
      ) : stats ? (
        <CompletionRateCard
          total={Number(stats.total)}
          completed={Number(stats.completed)}
          rate={Number(stats.completionRate)}
        />
      ) : null}

      {/* Stats grid */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="w-4 h-4 text-muted-foreground" />
          <h3 className="text-sm font-semibold text-foreground">Your Stats</h3>
        </div>

        {statsLoading ? (
          <div className="grid grid-cols-2 gap-2">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-20 rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            <StatsCard
              icon={Package}
              label="Total Assigned"
              value={Number(stats?.total ?? 0)}
              colorClass="bg-primary/10 text-primary"
            />
            <StatsCard
              icon={CheckCircle2}
              label="Completed"
              value={Number(stats?.completed ?? 0)}
              colorClass="bg-green-500/10 text-green-700 dark:text-green-400"
            />
            <StatsCard
              icon={Clock}
              label="Pending"
              value={Number(stats?.pending ?? 0)}
              colorClass="bg-primary/10 text-primary"
            />
            <StatsCard
              icon={XCircle}
              label="Failed"
              value={Number(stats?.failed ?? 0)}
              colorClass="bg-destructive/10 text-destructive"
            />
          </div>
        )}
      </div>

      {/* Logout */}
      <Button
        variant="outline"
        className="w-full h-11 rounded-xl border-destructive/30 text-destructive hover:bg-destructive/5 hover:border-destructive/50"
        onClick={logout}
        data-ocid="logout-btn"
      >
        <LogOut className="w-4 h-4 mr-2" />
        Sign Out
      </Button>

      {/* Footer */}
      <p className="text-center text-xs text-muted-foreground pb-2">
        © {new Date().getFullYear()}.{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-primary transition-colors"
        >
          Built with love using caffeine.ai
        </a>
      </p>
    </div>
  );
}
