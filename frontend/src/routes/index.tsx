import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Shield,
  FileText,
  Globe,
  Activity,
  Building2,
  TrendingUp,
  Zap,
  Lock,
} from "lucide-react";
import { useLocal, STORAGE_KEYS, SEED_DOCS } from "@/lib/mock-store";
import type { User, VaultDoc } from "@/lib/mock-store";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  const [user] = useLocal<User | null>(STORAGE_KEYS.user, null);
  const [docs] = useLocal<VaultDoc[]>(STORAGE_KEYS.docs, SEED_DOCS);
  const verified = docs.filter((d) => d.status === "verified").length;
  const pending = docs.filter((d) => d.status === "pending").length;
  const score = Math.round(
    docs.reduce((a, d) => a + d.score, 0) / Math.max(docs.length, 1),
  );

  const stats = [
    { label: "Documents", value: docs.length, icon: FileText, accent: "text-primary" },
    { label: "Verified", value: verified, icon: Shield, accent: "text-success" },
    { label: "Pending", value: pending, icon: Activity, accent: "text-warning" },
    { label: "Trust Score", value: `${score}`, icon: TrendingUp, accent: "text-primary-glow" },
  ];

  const quick = [
    { to: "/vault", title: "Digital Vault", desc: "Mini DigiLocker — secure your IDs.", icon: Shield },
    { to: "/browser", title: "AI Browser", desc: "Search the web with smart summaries.", icon: Globe },
    { to: "/urban", title: "Urban Services", desc: "Healthcare, jobs, schemes & more.", icon: Building2 },
    { to: "/documents", title: "Documents", desc: "Manage uploads & verifications.", icon: FileText },
  ];

  return (
    <div className="space-y-8">
      <section className="glass-card relative overflow-hidden p-7 md:p-10">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-primary">
            <Zap className="h-3 w-3" /> Live session
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            Welcome back, <span className="gradient-text">{user?.name?.split(" ")[0]}</span>
          </h1>
          <p className="mt-2 max-w-lg text-sm text-muted-foreground">
            Your AI browser, digital vault and urban services — unified in one secure dashboard.
          </p>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="glass-card p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-muted-foreground">
                {s.label}
              </span>
              <s.icon className={`h-4 w-4 ${s.accent}`} />
            </div>
            <div className="mt-3 text-3xl font-bold tracking-tight">{s.value}</div>
          </div>
        ))}
      </section>

      <section>
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Quick access
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quick.map((q) => (
            <Link
              key={q.to}
              to={q.to}
              className="glass-card group relative overflow-hidden p-5 transition hover:-translate-y-0.5 hover:glow"
            >
              <q.icon className="h-6 w-6 text-primary transition group-hover:scale-110" />
              <div className="mt-4 text-base font-semibold">{q.title}</div>
              <p className="mt-1 text-xs text-muted-foreground">{q.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="glass-card p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Recent documents
            </h3>
            <Link to="/vault" className="text-xs text-primary hover:underline">
              View vault →
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-border/60">
            {docs.slice(0, 4).map((d) => (
              <li key={d.id} className="flex items-center gap-3 py-3">
                <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary">
                  <FileText className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{d.name}</div>
                  <div className="text-xs text-muted-foreground">{d.category}</div>
                </div>
                <StatusPill status={d.status} />
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-card flex flex-col p-6">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Vault security
          </h3>
          <div className="mt-4 flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/15 text-primary">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <div className="text-base font-semibold">PIN protected</div>
              <div className="text-xs text-muted-foreground">Auto-locks after inactivity</div>
            </div>
          </div>
          <div className="mt-5 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Trust score</span>
              <span className="font-semibold text-primary">{score}/100</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-gradient-to-r from-primary to-primary-glow transition-all"
                style={{ width: `${score}%` }}
              />
            </div>
          </div>
          <Link
            to="/vault"
            className="mt-auto inline-flex items-center justify-center rounded-lg bg-primary py-2 text-sm font-semibold text-primary-foreground glow"
          >
            Open Vault
          </Link>
        </div>
      </section>
    </div>
  );
}

function StatusPill({ status }: { status: VaultDoc["status"] }) {
  const map = {
    verified: "bg-success/15 text-success",
    pending: "bg-warning/15 text-warning",
    rejected: "bg-destructive/15 text-destructive",
  } as const;
  return (
    <span
      className={`rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider ${map[status]}`}
    >
      {status}
    </span>
  );
}
