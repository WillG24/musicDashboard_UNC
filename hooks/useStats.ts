"use client";

import { useState, useEffect } from "react";

interface Stats {
  totalScrobbles: number;
  uniqueArtists: number;
  uniqueTracks: number;
  listeningDays: number;
  avgTracksPerDay: number;
}

export function useStats() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch("/api/lastfm/db-stats");
        if (!res.ok) throw new Error("Failed");
        const data = await res.json();
        setStats(data);
      } catch {
        setStats(null);
      } finally {
        setIsLoading(false);
      }
    }
    fetchStats();
  }, []);

  return { stats, isLoading };
}
