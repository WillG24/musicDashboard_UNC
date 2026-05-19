import { NextResponse } from "next/server";
import { getNowPlaying } from "@/lib/lastfm/client";

export const dynamic = "force-dynamic";

export async function GET() {
  const username = process.env.LASTFM_USERNAME;

  if (!username) {
    return NextResponse.json(
      { error: "LASTFM_USERNAME not configured" },
      { status: 500 }
    );
  }

  try {
    const data = await getNowPlaying(username);
    return NextResponse.json(data);
  } catch (error) {
    console.error("[now-playing] Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch now playing" },
      { status: 500 }
    );
  }
}
