import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export function BackButton() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  if (path === "/" || path === "/auth") return null;
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 text-xs font-medium text-foreground/80 backdrop-blur-md transition-all hover:bg-card hover:text-primary"
    >
      <ArrowLeft className="h-3.5 w-3.5" />
      Home
    </Link>
  );
}
