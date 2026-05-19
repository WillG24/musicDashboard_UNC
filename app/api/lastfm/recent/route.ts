import { NextResponse } from "next/server";
import { getRecentTracks } from "@/lib/lastfm/client";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const username = process.env.LASTFM_USERNAME;

  if (!username) {
    return NextResponse.json(
      { error: "LASTFM_USERNAME not configured" },
      { status: 500 }
    );
  }

  const { searchParams } = new URL(request.url);
  const limit = parseInt(searchParams.get("limit") ?? "20");

  try {
    const tracks = await getRecentTracks(username, limit);
    return NextResponse.json(tracks);
  } catch (error) {
    console.error("[recent-tracks] Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch recent tracks" },
      { status: 500 }
    );
  }
}
