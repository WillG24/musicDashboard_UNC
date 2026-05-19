// ─────────────────────────────────────────
//  Apple Music Command Center — Types
// ─────────────────────────────────────────

export type Period = "7day" | "1month" | "3month" | "6month" | "12month" | "overall";

export interface Track {
  name: string;
  artist: string;
  album: string;
  albumArt: string;
  url: string;
  playedAt?: Date | null;
  isNowPlaying?: boolean;
}

export interface Artist {
  name: string;
  playcount: number;
  url: string;
  imageUrl: string;
  rank: number;
}

export interface DashboardStats {
  totalScrobbles: number;
  uniqueArtists: number;
  uniqueTracks: number;
  listeningDays: number;
  avgTracksPerDay: number;
}

export interface HeatmapDay {
  date: string; // ISO date string
  count: number;
  level: 0 | 1 | 2 | 3 | 4; // Intensity level for color coding
}

export interface WeeklyStats {
  week: string;
  count: number;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
}
