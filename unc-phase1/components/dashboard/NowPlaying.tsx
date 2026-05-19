import { Music2 } from "lucide-react";

export function NowPlaying() {
  return (
    <div className="bg-surface border border-border rounded-xl p-4 flex items-center gap-4 relative overflow-hidden">
      {/* Left accent bar */}
      <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-accent" />

      {/* Album art placeholder */}
      <div className="w-12 h-12 rounded-lg bg-surface-elevated border border-border flex items-center justify-center flex-shrink-0">
        <Music2 size={18} className="text-text-muted" />
      </div>

      {/* Track info */}
      <div className="flex-1 min-w-0">
        <p className="text-[9px] text-accent tracking-[2px] font-mono mb-1">NOW PLAYING</p>
        <p className="text-sm text-text-secondary font-mono">
          Connect Last.fm to see live data
        </p>
        <p className="text-[10px] text-text-muted font-mono mt-0.5">
          Phase 2 coming soon
        </p>
      </div>

      {/* Pulse indicator */}
      <div className="flex-shrink-0">
        <div className="w-2 h-2 rounded-full bg-text-muted" />
      </div>
    </div>
  );
}
