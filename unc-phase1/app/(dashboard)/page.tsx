import { NowPlaying } from "@/components/dashboard/NowPlaying";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Music2, Users, Zap, Flame } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-5 animate-fade-in max-w-6xl">

      {/* Now Playing */}
      <NowPlaying />

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatsCard
          label="SCROBBLES"
          value="—"
          sub="Sync to load data"
          icon={Music2}
        />
        <StatsCard
          label="ARTISTS"
          value="—"
          sub="Sync to load data"
          icon={Users}
        />
        <StatsCard
          label="AVG / DAY"
          value="—"
          sub="tracks played"
          icon={Zap}
        />
        <StatsCard
          label="STREAK"
          value="—"
          sub="days active"
          icon={Flame}
        />
      </div>

      {/* Bottom panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">

        {/* Recent Tracks */}
        <Card>
          <CardHeader>
            <CardTitle>RECENT TRACKS</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col divide-y divide-border">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3 py-2.5">
                  <span className="text-[10px] text-text-muted font-mono w-4">{i + 1}</span>
                  <div className="w-8 h-8 rounded bg-surface-elevated border border-border flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="h-2.5 w-28 bg-surface-elevated rounded mb-1.5" />
                    <div className="h-2 w-20 bg-surface-elevated rounded" />
                  </div>
                  <span className="text-[9px] text-text-muted font-mono">—</span>
                </div>
              ))}
            </div>
            <p className="text-[10px] text-text-muted font-mono text-center pt-3">
              Connect Last.fm in Phase 2
            </p>
          </CardContent>
        </Card>

        {/* Top Artists */}
        <Card>
          <CardHeader>
            <CardTitle>TOP ARTISTS · THIS MONTH</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-[10px] text-text-muted font-mono w-16 truncate">
                    Artist {i + 1}
                  </span>
                  <div className="flex-1 h-1 bg-surface-elevated rounded-full">
                    <div
                      className="h-1 bg-accent/30 rounded-full"
                      style={{ width: `${100 - i * 18}%` }}
                    />
                  </div>
                  <span className="text-[9px] text-text-muted font-mono w-7 text-right">—</span>
                </div>
              ))}
            </div>
            <p className="text-[10px] text-text-muted font-mono text-center pt-4">
              Connect Last.fm in Phase 2
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
