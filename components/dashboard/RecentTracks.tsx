"use client";

import Image from "next/image";
import { Music2 } from "lucide-react";
import { useRecentTracks } from "@/hooks/useRecentTracks";
import { Skeleton } from "@/components/ui/skeleton";
import { timeAgo } from "@/lib/utils";

export function RecentTracks() {
  const { tracks, isLoading } = useRecentTracks(8);

  return (
    <div className="flex flex-col divide-y divide-border">
      {isLoading
        ? Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3 py-2.5">
              <span className="text-[10px] text-text-muted font-mono w-4">{i + 1}</span>
              <Skeleton className="w-8 h-8 rounded flex-shrink-0" />
              <div className="flex-1 space-y-1.5">
                <Skeleton className="h-2.5 w-28" />
                <Skeleton className="h-2 w-20" />
              </div>
              <Skeleton className="h-2 w-6" />
            </div>
          ))
        : tracks.slice(0, 8).map((track, i) => (
            <div key={i} className="flex items-center gap-3 py-2.5 group">
              <span className="text-[10px] text-text-muted font-mono w-4">
                {track.isNowPlaying ? (
                  <span className="text-accent">▶</span>
                ) : (
                  i + 1
                )}
              </span>

              {/* Album art */}
              <div className="w-8 h-8 rounded bg-surface-elevated border border-border flex-shrink-0 overflow-hidden">
                {track.albumArt && track.albumArt !== "/placeholder-album.png" ? (
                  <Image
                    src={track.albumArt}
                    alt={track.album}
                    width={32}
                    height={32}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Music2 size={12} className="text-text-muted" />
                  </div>
                )}
              </div>

              {/* Track info */}
              <div className="flex-1 min-w-0">
                <p className="text-[11px] text-text-secondary font-mono truncate group-hover:text-text-primary transition-colors">
                  {track.track}
                </p>
                <p className="text-[9px] text-text-muted font-mono truncate">
                  {track.artist}
                </p>
              </div>

              {/* Time */}
              <span className="text-[9px] text-text-muted font-mono flex-shrink-0">
                {track.isNowPlaying
                  ? "now"
                  : track.playedAt
                  ? timeAgo(new Date(track.playedAt))
                  : "—"}
              </span>
            </div>
          ))}
    </div>
  );
}
