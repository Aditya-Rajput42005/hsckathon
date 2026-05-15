import { createFileRoute, Link } from "@tanstack/react-router";
import { Globe, ArrowRight, Sparkles } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/browser")({
  component: BrowserPage,
});

function BrowserPage() {
  const [url, setUrl] = useState("");
  const [results, setResults] = useState<string[] | null>(null);

  const go = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    setResults([
      `AI summary for "${url}" — the page is about advanced topics. Reading time: 3 min.`,
      `Key points: secure data, decentralized identity, hybrid offline mode.`,
      `Related: ${url}/docs · ${url}/about · ${url}/blog`,
    ]);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">AI Browser</h1>
        <p className="text-sm text-muted-foreground">
          Search the web with smart inline summaries.
        </p>
      </div>

      <form onSubmit={go} className="glass-card flex items-center gap-2 p-2">
        <Globe className="ml-3 h-4 w-4 text-muted-foreground" />
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Search or type a URL..."
          className="flex-1 bg-transparent px-2 py-2 text-sm outline-none"
        />
        <button className="inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground glow">
          Browse <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </form>

      {results ? (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-primary">
            <Sparkles className="h-3.5 w-3.5" /> AI summary
          </div>
          {results.map((r, i) => (
            <div key={i} className="glass-card p-4 text-sm">
              {r}
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-card p-10 text-center">
          <Globe className="mx-auto h-12 w-12 text-primary/60" />
          <h3 className="mt-4 text-lg font-semibold">Start a smart search</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Type any URL or query above to get AI-powered summaries.
          </p>
          <Link to="/search" className="mt-4 inline-block text-xs text-primary hover:underline">
            Or open advanced search →
          </Link>
        </div>
      )}
    </div>
  );
}
