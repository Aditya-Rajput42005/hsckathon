import { createFileRoute } from "@tanstack/react-router";
import { Search, Filter } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/search")({
  component: SearchPage,
});

const SUGGESTIONS = [
  "How to verify Aadhaar online",
  "PAN card application status",
  "Government scholarships 2025",
  "Crop advisory for monsoon",
  "Free legal aid near me",
];

function SearchPage() {
  const [q, setQ] = useState("");
  const filtered = SUGGESTIONS.filter((s) =>
    s.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Search</h1>
        <p className="text-sm text-muted-foreground">Find documents, services, and info.</p>
      </div>
      <div className="glass-card flex items-center gap-2 p-2">
        <Search className="ml-3 h-4 w-4 text-muted-foreground" />
        <input
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search anything in GreenAuth..."
          className="flex-1 bg-transparent px-2 py-2 text-sm outline-none"
        />
        <button className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-2 text-xs">
          <Filter className="h-3.5 w-3.5" /> Filter
        </button>
      </div>
      <div className="space-y-2">
        <div className="text-xs uppercase tracking-wider text-muted-foreground">Suggestions</div>
        {filtered.map((s) => (
          <div
            key={s}
            className="glass-card flex cursor-pointer items-center justify-between p-4 text-sm transition hover:glow"
          >
            <span>{s}</span>
            <Search className="h-3.5 w-3.5 text-muted-foreground" />
          </div>
        ))}
      </div>
    </div>
  );
}
