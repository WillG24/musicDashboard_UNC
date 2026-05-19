// ─────────────────────────────────────────
//  Last.fm API Client
//  Docs: https://www.last.fm/api
// ─────────────────────────────────────────

const BASE_URL = "https://ws.audioscrobbler.com/2.0/";

interface LastfmTrack {
  name: string;
  artist: { "#text": string } | string;
  album: { "#text": string };
  image: Array<{ "#text": string; size: string }>;
  url: string;
  date?: { uts: string; "#text": string };
  "@attr"?: { nowplaying: string };
}

interface LastfmArtist {
  name: string;
  playcount: string;
  url: string;
  image: Array<{ "#text": string; size: string }>;
}

export interface NowPlayingTrack {
  isPlaying: boolean;
  track: string;
  artist: string;
  album: string;
  albumArt: string;
  url: string;
}

export interface RecentTrack {
  track: string;
  artist: string;
  album: string;
  albumArt: string;
  url: string;
  playedAt: Date | null; // null = currently playing
  isNowPlaying: boolean;
}

export interface TopArtist {
  name: string;
  playcount: number;
  url: string;
  imageUrl: string;
  rank: number;
}

// ─────────────────────────────────────────
//  Core fetcher
// ─────────────────────────────────────────

async function lfmFetch<T>(params: Record<string, string>): Promise<T> {
  const apiKey = process.env.LASTFM_API_KEY;
  if (!apiKey) throw new Error("LASTFM_API_KEY is not set");

  const url = new URL(BASE_URL);
  url.searchParams.set("api_key", apiKey);
  url.searchParams.set("format", "json");

  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }

  const res = await fetch(url.toString(), {
    next: { revalidate: 30 }, // Cache for 30s (Next.js cache)
  });

  if (!res.ok) {
    throw new Error(`Last.fm API error: ${res.status} ${res.statusText}`);
  }

  return res.json() as Promise<T>;
}

// ─────────────────────────────────────────
//  Helpers
// ─────────────────────────────────────────

function getBestImage(images: Array<{ "#text": string; size: string }>): string {
  const preferred = ["extralarge", "large", "medium", "small"];
  for (const size of preferred) {
    const img = images.find((i) => i.size === size && i["#text"]);
    if (img) return img["#text"];
  }
  return "/placeholder-album.png";
}

function getArtistName(artist: LastfmTrack["artist"]): string {
  return typeof artist === "string" ? artist : artist["#text"];
}

// ─────────────────────────────────────────
//  Public API methods
// ─────────────────────────────────────────

export async function getNowPlaying(username: string): Promise<NowPlayingTrack> {
  const data = await lfmFetch<{ recenttracks: { track: LastfmTrack[] } }>({
    method: "user.getRecentTracks",
    user: username,
    limit: "1",
  });

  const tracks = data.recenttracks.track;
  if (!tracks || tracks.length === 0) {
    return { isPlaying: false, track: "", artist: "", album: "", albumArt: "", url: "" };
  }

  const latest = tracks[0];
  const isPlaying = latest["@attr"]?.nowplaying === "true";

  return {
    isPlaying,
    track: latest.name,
    artist: getArtistName(latest.artist),
    album: latest.album["#text"],
    albumArt: getBestImage(latest.image),
    url: latest.url,
  };
}

export async function getRecentTracks(username: string, limit = 20): Promise<RecentTrack[]> {
  const data = await lfmFetch<{ recenttracks: { track: LastfmTrack[] } }>({
    method: "user.getRecentTracks",
    user: username,
    limit: String(limit),
    extended: "0",
  });

  return (data.recenttracks.track ?? []).map((track) => ({
    track: track.name,
    artist: getArtistName(track.artist),
    album: track.album["#text"],
    albumArt: getBestImage(track.image),
    url: track.url,
    playedAt: track.date ? new Date(parseInt(track.date.uts) * 1000) : null,
    isNowPlaying: track["@attr"]?.nowplaying === "true",
  }));
}

export async function getTopArtists(
  username: string,
  period: "overall" | "7day" | "1month" | "3month" | "6month" | "12month" = "1month",
  limit = 10
): Promise<TopArtist[]> {
  const data = await lfmFetch<{ topartists: { artist: LastfmArtist[] } }>({
    method: "user.getTopArtists",
    user: username,
    period,
    limit: String(limit),
  });

  return (data.topartists.artist ?? []).map((artist, index) => ({
    name: artist.name,
    playcount: parseInt(artist.playcount),
    url: artist.url,
    imageUrl: getBestImage(artist.image),
    rank: index + 1,
  }));
}

export async function getRecentTracksForSync(
  username: string,
  from?: number,
  page = 1
): Promise<{ tracks: LastfmTrack[]; totalPages: number }> {
  const params: Record<string, string> = {
    method: "user.getRecentTracks",
    user: username,
    limit: "200",
    page: String(page),
  };
  if (from) params.from = String(from);

  const data = await lfmFetch<{
    recenttracks: {
      track: LastfmTrack[];
      "@attr": { totalPages: string };
    };
  }>(params);

  return {
    tracks: data.recenttracks.track ?? [],
    totalPages: parseInt(data.recenttracks["@attr"].totalPages),
  };
}
