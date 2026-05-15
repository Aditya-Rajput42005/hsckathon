import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface UrbanItem {
  title: string;
  meta?: string;
  desc?: string;
  badge?: string;
}

export function ServicePage({
  title,
  subtitle,
  icon: Icon,
  sections,
}: {
  title: string;
  subtitle: string;
  icon: LucideIcon;
  sections: { heading: string; items: UrbanItem[] }[];
}) {
  return (
    <div className="space-y-6">
      <Link
        to="/urban"
        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="h-3 w-3" /> Urban Services
      </Link>

      <div className="glass-card flex items-center gap-4 p-6">
        <div className="grid h-14 w-14 place-items-center rounded-2xl bg-primary/15 text-primary glow">
          <Icon className="h-7 w-7" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        </div>
      </div>

      {sections.map((sec) => (
        <section key={sec.heading}>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            {sec.heading}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {sec.items.map((it) => (
              <div key={it.title} className="glass-card p-5 transition hover:-translate-y-0.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="text-sm font-semibold">{it.title}</div>
                  {it.badge && (
                    <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-primary">
                      {it.badge}
                    </span>
                  )}
                </div>
                {it.meta && <div className="mt-1 text-xs text-muted-foreground">{it.meta}</div>}
                {it.desc && <p className="mt-2 text-xs leading-relaxed text-foreground/80">{it.desc}</p>}
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
