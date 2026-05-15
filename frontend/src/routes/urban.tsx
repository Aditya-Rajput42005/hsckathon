import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, GraduationCap, Sprout, Briefcase, Landmark, Scale } from "lucide-react";

export const Route = createFileRoute("/urban")({
  component: UrbanHub,
});

const SERVICES = [
  { to: "/urban/healthcare", title: "Healthcare", desc: "Hospitals, doctors, emergency.", icon: Heart, tone: "from-rose-500/30 to-pink-500/10" },
  { to: "/urban/education", title: "Education", desc: "Schools, courses, scholarships.", icon: GraduationCap, tone: "from-sky-500/30 to-cyan-500/10" },
  { to: "/urban/agriculture", title: "Agriculture", desc: "Crop advisory & mandi prices.", icon: Sprout, tone: "from-emerald-500/30 to-lime-500/10" },
  { to: "/urban/jobs", title: "Jobs", desc: "Local & remote opportunities.", icon: Briefcase, tone: "from-amber-500/30 to-yellow-500/10" },
  { to: "/urban/schemes", title: "Govt Schemes", desc: "Eligibility & applications.", icon: Landmark, tone: "from-violet-500/30 to-fuchsia-500/10" },
  { to: "/urban/legal", title: "Legal Advice", desc: "FAQs & lawyer connect.", icon: Scale, tone: "from-teal-500/30 to-emerald-500/10" },
] as const;

function UrbanHub() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Urban Services Hub</h1>
        <p className="text-sm text-muted-foreground">
          Healthcare, jobs, government schemes & more — all in one place.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s) => (
          <Link
            key={s.to}
            to={s.to}
            className="glass-card group relative overflow-hidden p-6 transition hover:-translate-y-0.5 hover:glow"
          >
            <div className={`absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${s.tone} blur-2xl`} />
            <s.icon className="relative h-7 w-7 text-primary transition group-hover:scale-110" />
            <div className="relative mt-4 text-lg font-semibold">{s.title}</div>
            <p className="relative mt-1 text-sm text-muted-foreground">{s.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
