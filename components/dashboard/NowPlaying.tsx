"use client";

import Image from "next/image";
import { Music2 } from "lucide-react";
import { useNowPlaying } from "@/hooks/useNowPlaying";
import { Skeleton } from "@/components/ui/skeleton";
import { timeAgo } from "@/lib/utils";

export function NowPlaying() {
  const { data, isLoading, lastUpdated } = useNowPlaying(30_000);

  if (isLoading) {
    return (
      <div className="bg-surface border border-border rounded-xl p-4 flex items-center gap-4">
        <Skeleton className="w-12 h-12 rounded-lg flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-2 w-24" />
          <Skeleton className="h-3 w-48" />
          <Skeleton className="h-2 w-32" />
        </div>
      </div>
    );
  }

  const isPlaying = data?.isPlaying;

  return (
    <div className="bg-surface border border-border rounded-xl p-4 flex items-center gap-4 relative overflow-hidden">
      <div
        className={`absolute left-0 top-0 bottom-0 w-0.5 transition-colors duration-500 ${
          isPlaying ? "bg-accent" : "bg-border"
        }`}
      />

      <div className="w-12 h-12 rounded-lg bg-surface-elevated border border-border flex-shrink-0 overflow-hidden">
        {data?.albumArt && data.albumArt !== "/placeholder-album.png" ? (
          <Image
            src={data.albumArt}
            alt={data.album ?? "Album art"}
            width={48}
            height={48}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Music2 size={18} className="text-text-muted" />
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p className={`text-[9px] tracking-[2px] font-mono mb-1 ${isPlaying ? "text-accent" : "text-text-muted"}`}>
          {isPlaying ? "NOW PLAYING" : "LAST PLAYED"}
        </p>
        {data?.track ? (
          <>
            <p className="text-sm text-text-primary font-mono truncate">
              {data.track}
            </p>
            <p className="text-[10px] text-text-muted font-mono mt-0.5 truncate">
              {data.artist}{data.album ? ` · ${data.album}` : ""}
            </p>
          </>
        ) : (
          <p className="text-sm text-text-secondary font-mono">
            Nothing playing right now
          </p>
        )}
      </div>

      <div className="flex-shrink-0 flex flex-col items-end gap-1.5">
        {isPlaying ? (
          <div className="flex items-end gap-0.5 h-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="w-0.5 bg-accent rounded-full animate-pulse-slow"
                style={{
                  height: `${[12, 16, 10, 14][i - 1]}px`,
                  animationDelay: `${i * 0.15}s`,
                }}
              />
            ))}
          </div>
        ) : (
          <div className="w-2 h-2 rounded-full bg-text-muted" />
        )}
        {lastUpdated && (
          <p className="text-[8px] text-text-muted font-mono">
            {timeAgo(lastUpdated)}
          </p>
        )}
      </div>
    </div>
  );
}
