"use client";

import { useState } from "react";
import Image from "next/image";
import { useTopArtists } from "@/hooks/useTopArtists";
import { Skeleton } from "@/components/ui/skeleton";
import { formatNumber } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { Period } from "@/types";

const PERIODS: { label: string; value: Period }[] = [
  { label: "7D", value: "7day" },
  { label: "1M", value: "1month" },
  { label: "3M", value: "3month" },
  { label: "6M", value: "6month" },
  { label: "1Y", value: "12month" },
  { label: "ALL", value: "overall" },
];

export function TopArtists() {
  const [period, setPeriod] = useState<Period>("1month");
  const { artists, isLoading } = useTopArtists(period, 8);

  const maxCount = artists[0]?.playcount ?? 1;

  return (
    <div>
      {/* Period filter */}
      <div className="flex items-center gap-1 mb-4">
        {PERIODS.map((p) => (
          <button
            key={p.value}
            onClick={() => setPeriod(p.value)}
            className={cn(
              "px-2 py-0.5 text-[9px] font-mono rounded transition-all",
              period === p.value
                ? "bg-accent text-white"
                : "text-text-muted hover:text-text-secondary"
            )}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Artists list */}
      <div className="flex flex-col gap-2.5">
        {isLoading
          ? Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <Skeleton className="w-6 h-6 rounded flex-shrink-0" />
                <Skeleton className="h-2 w-20 flex-shrink-0" />
                <Skeleton className="flex-1 h-1" />
                <Skeleton className="h-2 w-8" />
              </div>
            ))
          : artists.map((artist, i) => (
              <div key={artist.name} className="flex items-center gap-3 group">
                {/* Rank */}
                <span className="text-[9px] text-text-muted font-mono w-4 flex-shrink-0">
                  {i + 1}
                </span>

                {/* Artist image */}
                <div className="w-6 h-6 rounded bg-surface-elevated border border-border flex-shrink-0 overflow-hidden">
                  {artist.imageUrl && artist.imageUrl !== "/placeholder-album.png" ? (
                    <Image
                      src={artist.imageUrl}
                      alt={artist.name}
                      width={24}
                      height={24}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-surface-elevated" />
                  )}
                </div>

                {/* Name */}
                <span className="text-[10px] text-text-secondary font-mono w-24 truncate flex-shrink-0 group-hover:text-text-primary transition-colors">
                  {artist.name}
                </span>

                {/* Bar */}
                <div className="flex-1 h-1 bg-surface-elevated rounded-full overflow-hidden">
                  <div
                    className="h-full bg-accent rounded-full transition-all duration-500"
                    style={{ width: `${(artist.playcount / maxCount) * 100}%` }}
                  />
                </div>

                {/* Count */}
                <span className="text-[9px] text-text-muted font-mono w-8 text-right flex-shrink-0">
                  {formatNumber(artist.playcount)}
                </span>
              </div>
            ))}
      </div>
    </div>
  );
}
