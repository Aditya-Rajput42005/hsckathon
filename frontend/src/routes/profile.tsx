import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Smartphone, Laptop, Tablet, Mail, ShieldCheck } from "lucide-react";
import { useLocal, STORAGE_KEYS } from "@/lib/mock-store";
import type { User } from "@/lib/mock-store";

export const Route = createFileRoute("/profile")({
  component: ProfilePage,
});

function ProfilePage() {
  const [user] = useLocal<User | null>(STORAGE_KEYS.user, null);
  if (!user) return null;

  const devices = [
    { name: "MacBook Pro", icon: Laptop, last: "Active now", current: true },
    { name: "iPhone 15", icon: Smartphone, last: "2h ago" },
    { name: "iPad Air", icon: Tablet, last: "Yesterday" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Profile</h1>

      <div className="glass-card flex flex-col items-start gap-5 p-6 md:flex-row md:items-center">
        <div className="grid h-20 w-20 place-items-center rounded-3xl bg-primary text-3xl font-bold text-primary-foreground glow">
          {user.name.slice(0, 1).toUpperCase()}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold">{user.name}</h2>
            {user.verified && (
              <span className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-success">
                <CheckCircle2 className="h-3 w-3" /> Verified
              </span>
            )}
          </div>
          <div className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
            <Mail className="h-3.5 w-3.5" /> {user.email}
          </div>
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] text-primary">
            <ShieldCheck className="h-3 w-3" /> Active account · End-to-end encrypted
          </div>
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Connected devices
        </h3>
        <ul className="mt-4 divide-y divide-border/60">
          {devices.map((d) => (
            <li key={d.name} className="flex items-center gap-3 py-3">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary">
                <d.icon className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium">{d.name}</div>
                <div className="text-xs text-muted-foreground">{d.last}</div>
              </div>
              {d.current && (
                <span className="rounded-full bg-success/15 px-2 py-0.5 text-[10px] font-medium uppercase text-success">
                  Current
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
