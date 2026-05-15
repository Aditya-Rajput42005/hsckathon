import { Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { AppSidebar } from "./AppSidebar";
import { BackButton } from "./BackButton";
import { auth, useLocal, STORAGE_KEYS } from "@/lib/mock-store";
import type { User } from "@/lib/mock-store";
import { Bell, Wifi } from "lucide-react";

export function AppShell() {
  const navigate = useNavigate();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [user] = useLocal<User | null>(STORAGE_KEYS.user, null);

  useEffect(() => {
    if (!user && path !== "/auth") {
      navigate({ to: "/auth" });
    }
    if (user && path === "/auth") {
      navigate({ to: "/" });
    }
  }, [user, path, navigate]);

  if (path === "/auth") return <Outlet />;
  if (!user) return null;

  return (
    <div className="flex min-h-screen w-full">
      <AppSidebar />
      <main className="relative flex-1 overflow-x-hidden">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-border/40 bg-background/60 px-5 py-3 backdrop-blur-xl">
          <BackButton />
          <div className="ml-auto flex items-center gap-3">
            <span className="hidden items-center gap-1.5 rounded-full bg-success/10 px-2.5 py-1 text-[11px] font-medium text-success md:inline-flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
              Live
            </span>
            <button className="rounded-full p-2 text-muted-foreground hover:bg-card hover:text-foreground">
              <Wifi className="h-4 w-4" />
            </button>
            <button className="rounded-full p-2 text-muted-foreground hover:bg-card hover:text-foreground">
              <Bell className="h-4 w-4" />
            </button>
            <div className="grid h-8 w-8 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
              {user.name.slice(0, 1).toUpperCase()}
            </div>
          </div>
        </header>
        <div className="px-5 py-6 md:px-8 md:py-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export { auth };
