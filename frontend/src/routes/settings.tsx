import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Moon, Sun, Wifi, WifiOff, Bell, Lock, Shield, Smartphone } from "lucide-react";
import { useLocal, STORAGE_KEYS } from "@/lib/mock-store";

export const Route = createFileRoute("/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  const [theme, setTheme] = useLocal<"dark" | "light">(STORAGE_KEYS.theme, "dark");
  const [online, setOnline] = useState(true);
  const [twoFA, setTwoFA] = useState(false);
  const [notifs, setNotifs] = useState({ docs: true, security: true, login: false });

  useEffect(() => {
    document.documentElement.classList.toggle("light", theme === "light");
  }, [theme]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Settings</h1>

      <Section title="Theme" icon={theme === "dark" ? Moon : Sun}>
        <div className="flex items-center gap-3">
          <ToggleBtn active={theme === "dark"} onClick={() => setTheme("dark")} icon={Moon} label="Dark" />
          <ToggleBtn active={theme === "light"} onClick={() => setTheme("light")} icon={Sun} label="Light" />
        </div>
      </Section>

      <Section title="Security" icon={Shield}>
        <Row label="Change vault PIN" action={
          <button
            onClick={() => { localStorage.removeItem(STORAGE_KEYS.pin); localStorage.removeItem(STORAGE_KEYS.unlocked); window.dispatchEvent(new StorageEvent("storage", {key: STORAGE_KEYS.pin})); }}
            className="text-xs font-medium text-primary hover:underline"
          >
            Reset PIN
          </button>
        } />
        <Row label="Two-factor authentication" action={<Switch on={twoFA} onChange={setTwoFA} />} />
        <Row label="Trusted devices" action={<span className="text-xs text-muted-foreground">3 devices</span>} icon={Smartphone} />
      </Section>

      <Section title="Network" icon={online ? Wifi : WifiOff}>
        <div className="flex items-center gap-3">
          <ToggleBtn active={online} onClick={() => setOnline(true)} icon={Wifi} label="Online" />
          <ToggleBtn active={!online} onClick={() => setOnline(false)} icon={WifiOff} label="Solar (Offline)" />
        </div>
        <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] text-primary">
          Cached data ready · 12 MB
        </div>
      </Section>

      <Section title="Notifications" icon={Bell}>
        <Row label="Document alerts" action={<Switch on={notifs.docs} onChange={(v) => setNotifs((p) => ({...p, docs: v}))} />} />
        <Row label="Security alerts" action={<Switch on={notifs.security} onChange={(v) => setNotifs((p) => ({...p, security: v}))} />} />
        <Row label="Login alerts" action={<Switch on={notifs.login} onChange={(v) => setNotifs((p) => ({...p, login: v}))} />} />
      </Section>
    </div>
  );
}

function Section({ title, icon: Icon, children }: { title: string; icon: typeof Lock; children: React.ReactNode }) {
  return (
    <div className="glass-card p-6">
      <div className="mb-4 flex items-center gap-2">
        <Icon className="h-4 w-4 text-primary" />
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">{title}</h3>
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function Row({ label, action, icon: Icon }: { label: string; action: React.ReactNode; icon?: typeof Lock }) {
  return (
    <div className="flex items-center justify-between border-t border-border/40 pt-3 first:border-0 first:pt-0">
      <div className="flex items-center gap-2 text-sm">
        {Icon && <Icon className="h-3.5 w-3.5 text-muted-foreground" />} {label}
      </div>
      {action}
    </div>
  );
}

function ToggleBtn({ active, onClick, icon: Icon, label }: { active: boolean; onClick: () => void; icon: typeof Sun; label: string }) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition ${
        active
          ? "border-primary bg-primary/10 text-primary glow"
          : "border-border bg-card text-muted-foreground hover:text-foreground"
      }`}
    >
      <Icon className="h-3.5 w-3.5" /> {label}
    </button>
  );
}

function Switch({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!on)}
      className={`relative h-5 w-9 rounded-full transition ${on ? "bg-primary" : "bg-muted"}`}
    >
      <span
        className={`absolute top-0.5 h-4 w-4 rounded-full bg-background transition-all ${
          on ? "left-[18px]" : "left-0.5"
        }`}
      />
    </button>
  );
}
