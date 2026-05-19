"use client";

import { useState, useEffect, useCallback } from "react";
import type { NowPlayingTrack } from "@/lib/lastfm/client";

interface UseNowPlayingResult {
  data: NowPlayingTrack | null;
  isLoading: boolean;
  error: string | null;
  lastUpdated: Date | null;
}

export function useNowPlaying(intervalMs = 30_000): UseNowPlayingResult {
  const [data, setData] = useState<NowPlayingTrack | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetch = useCallback(async () => {
    try {
      const res = await window.fetch("/api/lastfm/now-playing");
      if (!res.ok) throw new Error("Failed to fetch");
      const json = await res.json();
      setData(json);
      setError(null);
      setLastUpdated(new Date());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetch();
    const interval = setInterval(fetch, intervalMs);
    return () => clearInterval(interval);
  }, [fetch, intervalMs]);

  return { data, isLoading, error, lastUpdated };
}
