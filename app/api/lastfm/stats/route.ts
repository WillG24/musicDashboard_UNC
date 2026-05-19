import { NextResponse } from "next/server";
import { getTopArtists } from "@/lib/lastfm/client";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const username = process.env.LASTFM_USERNAME;
  if (!username) {
    return NextResponse.json({ error: "LASTFM_USERNAME not configured" }, { status: 500 });
  }

  const { searchParams } = new URL(request.url);
  const period = (searchParams.get("period") ?? "1month") as
    | "overall" | "7day" | "1month" | "3month" | "6month" | "12month";
  const limit = parseInt(searchParams.get("limit") ?? "10");

  try {
    const artists = await getTopArtists(username, period, limit);
    return NextResponse.json(artists);
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
