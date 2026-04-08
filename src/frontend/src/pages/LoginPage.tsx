import { Button } from "@/components/ui/button";
import { CheckCircle, Package, Shield, Truck } from "lucide-react";
import { useAuth } from "../hooks/useAuth";

const features = [
  { Icon: Truck, text: "Track your assigned deliveries" },
  { Icon: CheckCircle, text: "Mark deliveries as complete" },
  { Icon: Shield, text: "Secure driver authentication" },
];

export default function LoginPage() {
  const { login, isLoading } = useAuth();

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-between px-6 py-12 max-w-md mx-auto">
      {/* Top: Logo & Branding */}
      <div className="flex flex-col items-center gap-3 pt-8">
        <div className="w-20 h-20 rounded-2xl bg-primary flex items-center justify-center shadow-elevated">
          <Package className="w-10 h-10 text-primary-foreground" />
        </div>
        <div className="text-center">
          <h1 className="text-2xl font-bold font-display text-foreground">
            Shaant Infosystem
          </h1>
          <p className="text-sm text-muted-foreground mt-1 tracking-wide uppercase font-medium">
            Delivery Driver Portal
          </p>
        </div>
      </div>

      {/* Middle: Illustration area + features */}
      <div className="flex flex-col items-center gap-6 w-full">
        {/* Hero card */}
        <div className="w-full bg-card rounded-2xl border border-border shadow-md p-6 text-center">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <Truck className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-lg font-bold font-display text-foreground mb-1">
            Ready to Deliver?
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Sign in with Internet Identity to access your delivery tasks and
            track your progress.
          </p>
        </div>

        {/* Features list */}
        <div className="w-full space-y-3">
          {features.map(({ Icon, text }) => (
            <div
              key={text}
              className="flex items-center gap-3 bg-card rounded-xl border border-border px-4 py-3"
            >
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Icon className="w-4 h-4 text-primary" />
              </div>
              <span className="text-sm font-medium text-foreground">
                {text}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom: CTA */}
      <div className="w-full space-y-3">
        <Button
          className="w-full h-14 text-base font-bold rounded-xl shadow-elevated"
          onClick={login}
          disabled={isLoading}
          data-ocid="login-btn"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
              Connecting…
            </span>
          ) : (
            "Sign In with Internet Identity"
          )}
        </Button>
        <p className="text-center text-xs text-muted-foreground leading-relaxed">
          Secure, passwordless login powered by{" "}
          <span className="text-primary font-medium">Internet Identity</span>
        </p>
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
    </div>
  );
}
