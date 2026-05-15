import { Link, useRouterState } from "@tanstack/react-router";
import {
  Home,
  Globe,
  Search,
  Shield,
  FileText,
  User,
  Settings,
  Building2,
  LogOut,
  Sparkles,
} from "lucide-react";
import { auth } from "@/lib/mock-store";
import { useNavigate } from "@tanstack/react-router";

const items = [
  { to: "/", label: "Home", icon: Home },
  { to: "/browser", label: "AI Browser", icon: Globe },
  { to: "/search", label: "Search", icon: Search },
  { to: "/vault", label: "Digital Vault", icon: Shield },
  { to: "/documents", label: "Documents", icon: FileText },
  { to: "/urban", label: "Urban Services", icon: Building2 },
  { to: "/profile", label: "Profile", icon: User },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;

export function AppSidebar() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();

  return (
    <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar/80 backdrop-blur-xl">
      <div className="flex items-center gap-2 px-5 py-6">
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground glow">
          <Sparkles className="h-5 w-5" />
        </div>
        <div>
          <div className="text-sm font-semibold tracking-tight gradient-text">GreenAuth</div>
          <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
            AI Browser
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {items.map(({ to, label, icon: Icon }) => {
          const active = to === "/" ? path === "/" : path.startsWith(to);
          return (
            <Link
              key={to}
              to={to}
              className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all ${
                active
                  ? "bg-sidebar-accent text-primary glow"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
              {active && (
                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />
              )}
            </Link>
          );
        })}
      </nav>

      <button
        onClick={() => {
          auth.signOut();
          navigate({ to: "/auth" });
        }}
        className="m-3 flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-sidebar-foreground/70 hover:bg-destructive/10 hover:text-destructive"
      >
        <LogOut className="h-4 w-4" /> Sign out
      </button>
    </aside>
  );
}
