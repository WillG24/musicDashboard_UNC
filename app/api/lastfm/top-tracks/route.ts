import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { scrobbles } from "@/lib/db/schema";
import { sql, gte } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const period = searchParams.get("period") ?? "1month";
  const limit = parseInt(searchParams.get("limit") ?? "20");

  try {
    let fromDate: Date | null = null;
    const now = new Date();

    switch (period) {
      case "7day":   fromDate = new Date(now.setDate(now.getDate() - 7)); break;
      case "1month": fromDate = new Date(now.setMonth(now.getMonth() - 1)); break;
      case "3month": fromDate = new Date(now.setMonth(now.getMonth() - 3)); break;
      case "6month": fromDate = new Date(now.setMonth(now.getMonth() - 6)); break;
      case "12month": fromDate = new Date(now.setFullYear(now.getFullYear() - 1)); break;
      default: fromDate = null;
    }

    const query = db
      .select({
        trackName: scrobbles.trackName,
        artistName: scrobbles.artistName,
        albumName: scrobbles.albumName,
        albumArt: scrobbles.albumArt,
        playcount: sql<number>`count(*) as playcount`,
      })
      .from(scrobbles)
      .groupBy(scrobbles.trackName, scrobbles.artistName)
      .orderBy(sql`playcount desc`)
      .limit(limit);

    const rows = fromDate
      ? await query.where(gte(scrobbles.playedAt, fromDate))
      : await query;

    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
