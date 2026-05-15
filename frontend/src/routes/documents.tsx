import { createFileRoute } from "@tanstack/react-router";
import { FileText, Filter } from "lucide-react";
import { useLocal, STORAGE_KEYS, SEED_DOCS } from "@/lib/mock-store";
import type { VaultDoc } from "@/lib/mock-store";
import { useState } from "react";

export const Route = createFileRoute("/documents")({
  component: DocumentsPage,
});

function DocumentsPage() {
  const [docs] = useLocal<VaultDoc[]>(STORAGE_KEYS.docs, SEED_DOCS);
  const [status, setStatus] = useState<"all" | VaultDoc["status"]>("all");
  const list = status === "all" ? docs : docs.filter((d) => d.status === status);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Documents</h1>
        <p className="text-sm text-muted-foreground">All uploads & verification status.</p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Filter className="h-4 w-4 text-muted-foreground" />
        {(["all", "verified", "pending", "rejected"] as const).map((s) => (
          <button
            key={s}
            onClick={() => setStatus(s)}
            className={`rounded-full px-3 py-1.5 text-xs font-medium capitalize transition ${
              status === s
                ? "bg-primary text-primary-foreground glow"
                : "border border-border bg-card text-muted-foreground hover:text-foreground"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="glass-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-card/50 text-left text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-4 py-3">Document</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Uploaded</th>
              <th className="px-4 py-3">Score</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {list.map((d) => (
              <tr key={d.id} className="transition hover:bg-card/40">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <FileText className="h-4 w-4 text-primary" />
                    <span className="font-medium">{d.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{d.category}</td>
                <td className="px-4 py-3 text-muted-foreground">
                  {new Date(d.uploadedAt).toLocaleDateString()}
                </td>
                <td className="px-4 py-3 font-semibold text-primary">{d.score}</td>
                <td className="px-4 py-3">
                  <StatusPill status={d.status} />
                </td>
              </tr>
            ))}
            {list.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center text-sm text-muted-foreground">
                  No documents found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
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
    <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium uppercase ${map[status]}`}>
      {status}
    </span>
  );
}
