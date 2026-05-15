import { createFileRoute } from "@tanstack/react-router";
import { Landmark } from "lucide-react";
import { ServicePage } from "@/components/ServicePage";
import { useState } from "react";

const CATS = ["All", "Youth", "Farmers", "Women", "Students", "Senior citizens"] as const;

export const Route = createFileRoute("/urban/schemes")({
  component: SchemesPage,
});

function SchemesPage() {
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");
  return (
    <div className="space-y-6">
      <ServicePage
        title="Government Schemes"
        subtitle="Discover, check eligibility, and apply."
        icon={Landmark}
        sections={[]}
      />
      <div className="-mt-4 flex flex-wrap gap-2">
        {CATS.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
              cat === c
                ? "bg-primary text-primary-foreground glow"
                : "border border-border bg-card text-muted-foreground hover:text-foreground"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SCHEMES.filter((s) => cat === "All" || s.cat === cat).map((s) => (
          <div key={s.title} className="glass-card p-5">
            <div className="flex items-start justify-between">
              <div className="text-sm font-semibold">{s.title}</div>
              <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-medium uppercase text-primary">
                {s.cat}
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{s.desc}</p>
            <div className="mt-3 flex items-center justify-between text-[11px]">
              <span className="text-muted-foreground">Docs needed: Aadhaar, Income proof</span>
              <button className="font-medium text-primary hover:underline">Check eligibility →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const SCHEMES = [
  { title: "PM Yuva Internship", cat: "Youth", desc: "12-month internship in govt offices with stipend." },
  { title: "PM-Kisan Samman", cat: "Farmers", desc: "₹6,000/year direct income support." },
  { title: "Mahila Samriddhi", cat: "Women", desc: "Low-interest loans for women entrepreneurs." },
  { title: "NSP Scholarship", cat: "Students", desc: "Up to ₹50k/year for higher studies." },
  { title: "Indira Gandhi Pension", cat: "Senior citizens", desc: "Monthly pension for citizens 60+." },
  { title: "Skill India Mission", cat: "Youth", desc: "Free certified vocational training." },
] as const;
