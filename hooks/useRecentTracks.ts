"use client";

import { useState, useEffect, useCallback } from "react";
import type { RecentTrack } from "@/lib/lastfm/client";

interface UseRecentTracksResult {
  tracks: RecentTrack[];
  isLoading: boolean;
  error: string | null;
}

export function useRecentTracks(limit = 10, intervalMs = 60_000): UseRecentTracksResult {
  const [tracks, setTracks] = useState<RecentTrack[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(async () => {
    try {
      const res = await window.fetch(`/api/lastfm/recent?limit=${limit}`);
      if (!res.ok) throw new Error("Failed to fetch");
      const json = await res.json();
      setTracks(json);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setIsLoading(false);
    }
  }, [limit]);

  useEffect(() => {
    fetch();
    const interval = setInterval(fetch, intervalMs);
    return () => clearInterval(interval);
  }, [fetch, intervalMs]);

  return { tracks, isLoading, error };
}
