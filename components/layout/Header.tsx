"use client";

import { usePathname } from "next/navigation";
import { SyncButton } from "@/components/ui/SyncButton";

const PAGE_TITLES: Record<string, string> = {
  "/": "DASHBOARD",
  "/now-playing": "NOW PLAYING",
  "/history": "HISTORY",
  "/top-artists": "TOP ARTISTS",
  "/top-tracks": "TOP TRACKS",
  "/heatmap": "HEATMAP",
  "/trends": "TRENDS",
  "/settings": "SETTINGS",
};

export function Header() {
  const pathname = usePathname();
  const title = PAGE_TITLES[pathname] ?? "DASHBOARD";

  return (
    <header className="h-12 flex-shrink-0 bg-background border-b border-border flex items-center justify-between px-6 sticky top-0 z-10">
      <h1 className="font-display text-[11px] tracking-[3px] text-text-secondary">
        {title}
      </h1>

      <div className="flex items-center gap-3">
        <SyncButton />

        {/* Live badge */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-accent/10 border border-accent/20">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-glow-pulse" />
          <span className="text-[9px] text-accent tracking-[2px] font-mono">LIVE</span>
        </div>

        {/* User avatar */}
        <div className="w-7 h-7 rounded-full bg-surface border border-border flex items-center justify-center">
          <span className="text-[9px] text-text-muted font-mono">WG</span>
        </div>
      </div>
    </header>
  );
}
