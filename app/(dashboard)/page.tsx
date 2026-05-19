"use client";

import { NowPlaying } from "@/components/dashboard/NowPlaying";
import { RecentTracks } from "@/components/dashboard/RecentTracks";
import { TopArtists } from "@/components/dashboard/TopArtists";
import { Heatmap } from "@/components/dashboard/Heatmap";
import { WeeklyChart } from "@/components/dashboard/WeeklyChart";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useStats } from "@/hooks/useStats";
import { formatNumber } from "@/lib/utils";
import { Music2, Users, Zap, Calendar } from "lucide-react";

export default function DashboardPage() {
  const { stats, isLoading } = useStats();

  return (
    <div className="flex flex-col gap-5 animate-fade-in max-w-6xl">

      <NowPlaying />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatsCard
          label="SCROBBLES"
          value={isLoading ? "..." : stats ? formatNumber(stats.totalScrobbles) : "—"}
          sub={stats?.totalScrobbles ? "total tracks" : "Sync to load"}
          icon={Music2}
        />
        <StatsCard
          label="ARTISTS"
          value={isLoading ? "..." : stats ? formatNumber(stats.uniqueArtists) : "—"}
          sub={stats?.uniqueArtists ? "unique artists" : "Sync to load"}
          icon={Users}
        />
        <StatsCard
          label="AVG / DAY"
          value={isLoading ? "..." : stats ? stats.avgTracksPerDay : "—"}
          sub="tracks per day"
          icon={Zap}
        />
        <StatsCard
          label="ACTIVE DAYS"
          value={isLoading ? "..." : stats ? stats.listeningDays : "—"}
          sub="days with music"
          icon={Calendar}
        />
      </div>

      {/* Heatmap */}
      <Card>
        <CardHeader>
          <CardTitle>LISTENING ACTIVITY · LAST 12 MONTHS</CardTitle>
        </CardHeader>
        <CardContent>
          <Heatmap />
        </CardContent>
      </Card>

      {/* Weekly + Top Artists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <Card>
          <CardHeader>
            <CardTitle>WEEKLY SCROBBLES</CardTitle>
          </CardHeader>
          <CardContent>
            <WeeklyChart />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>TOP ARTISTS</CardTitle>
          </CardHeader>
          <CardContent>
            <TopArtists />
          </CardContent>
        </Card>
      </div>

      {/* Recent Tracks */}
      <Card>
        <CardHeader>
          <CardTitle>RECENT TRACKS</CardTitle>
        </CardHeader>
        <CardContent>
          <RecentTracks />
        </CardContent>
      </Card>

    </div>
  );
}
