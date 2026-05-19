"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { Music2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { cn, formatNumber } from "@/lib/utils";
import type { Period } from "@/types";

interface TopTrack {
  trackName: string;
  artistName: string;
  albumName: string | null;
  albumArt: string | null;
  playcount: number;
}

const PERIODS: { label: string; value: Period }[] = [
  { label: "7 DAYS", value: "7day" },
  { label: "1 MONTH", value: "1month" },
  { label: "3 MONTHS", value: "3month" },
  { label: "6 MONTHS", value: "6month" },
  { label: "1 YEAR", value: "12month" },
  { label: "ALL TIME", value: "overall" },
];

export default function TopTracksPage() {
  const [period, setPeriod] = useState<Period>("1month");
  const [tracks, setTracks] = useState<TopTrack[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchTracks = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/lastfm/top-tracks?period=${period}&limit=50`);
      if (!res.ok) throw new Error("Failed");
      const data = await res.json();
      setTracks(data);
    } catch {
      setTracks([]);
    } finally {
      setIsLoading(false);
    }
  }, [period]);

  useEffect(() => {
    fetchTracks();
  }, [fetchTracks]);

  const maxCount = tracks[0]?.playcount ?? 1;

  return (
    <div className="flex flex-col gap-5 animate-fade-in max-w-4xl">

      {/* Period filter */}
      <div className="flex items-center gap-2 flex-wrap">
        {PERIODS.map((p) => (
          <button
            key={p.value}
            onClick={() => setPeriod(p.value)}
            className={cn(
              "px-3 py-1.5 text-[10px] font-mono rounded-lg border transition-all duration-150",
              period === p.value
                ? "bg-accent border-accent text-white"
                : "border-border text-text-muted hover:border-accent/50 hover:text-text-secondary"
            )}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Track count */}
      {!isLoading && (
        <p className="text-[10px] text-text-muted font-mono">
          {tracks.length} tracks · sorted by plays
        </p>
      )}

      {/* Tracks list */}
      <div className="flex flex-col divide-y divide-border">
        {isLoading
          ? Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4 py-3">
                <Skeleton className="w-8 h-4 flex-shrink-0" />
                <Skeleton className="w-10 h-10 rounded flex-shrink-0" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-3 w-40" />
                  <Skeleton className="h-2 w-28" />
                </div>
                <Skeleton className="h-1 w-24" />
                <Skeleton className="h-3 w-8" />
              </div>
            ))
          : tracks.length === 0
          ? (
            <div className="text-center py-16">
              <Music2 size={32} className="text-text-muted mx-auto mb-3" />
              <p className="text-text-muted font-mono text-sm">No tracks for this period</p>
              <p className="text-text-muted font-mono text-xs mt-1">Try syncing more data or selecting a longer period</p>
            </div>
          )
          : tracks.map((track, i) => (
              <div key={`${track.trackName}-${track.artistName}`} className="flex items-center gap-4 py-3 group hover:bg-surface/50 px-2 -mx-2 rounded-lg transition-colors">

                {/* Rank */}
                <div className="w-8 flex-shrink-0 text-right">
                  {i < 3 ? (
                    <span className={cn(
                      "font-display text-sm font-bold",
                      i === 0 && "text-yellow-400",
                      i === 1 && "text-slate-300",
                      i === 2 && "text-amber-600",
                    )}>
                      {i + 1}
                    </span>
                  ) : (
                    <span className="text-[11px] text-text-muted font-mono">{i + 1}</span>
                  )}
                </div>

                {/* Album art */}
                <div className="w-10 h-10 rounded bg-surface-elevated border border-border flex-shrink-0 overflow-hidden">
                  {track.albumArt && track.albumArt !== "/placeholder-album.png" ? (
                    <Image
                      src={track.albumArt}
                      alt={track.albumName ?? track.trackName}
                      width={40}
                      height={40}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Music2 size={14} className="text-text-muted" />
                    </div>
                  )}
                </div>

                {/* Track info */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-text-primary font-mono truncate group-hover:text-accent transition-colors">
                    {track.trackName}
                  </p>
                  <p className="text-[10px] text-text-muted font-mono truncate mt-0.5">
                    {track.artistName}
                    {track.albumName ? ` · ${track.albumName}` : ""}
                  </p>
                </div>

                {/* Play bar */}
                <div className="hidden md:block w-32 h-1 bg-surface-elevated rounded-full flex-shrink-0 overflow-hidden">
                  <div
                    className="h-full bg-accent/60 rounded-full transition-all duration-500"
                    style={{ width: `${(track.playcount / maxCount) * 100}%` }}
                  />
                </div>

                {/* Playcount */}
                <div className="flex-shrink-0 text-right">
                  <span className="text-sm text-text-primary font-mono">
                    {formatNumber(track.playcount)}
                  </span>
                  <p className="text-[8px] text-text-muted font-mono">plays</p>
                </div>
              </div>
            ))}
      </div>
    </div>
  );
}
