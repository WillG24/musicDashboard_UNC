"use client";

import { useState, useEffect, useCallback } from "react";
import type { TopArtist } from "@/lib/lastfm/client";
import type { Period } from "@/types";

export function useTopArtists(period: Period = "1month", limit = 10) {
  const [artists, setArtists] = useState<TopArtist[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchArtists = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/lastfm/stats?period=${period}&limit=${limit}`);
      if (!res.ok) throw new Error("Failed");
      const data = await res.json();
      setArtists(data);
      setError(null);
    } catch {
      setError("Failed to fetch top artists");
    } finally {
      setIsLoading(false);
    }
  }, [period, limit]);

  useEffect(() => {
    fetchArtists();
  }, [fetchArtists]);

  return { artists, isLoading, error };
}
