import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { scrobbles } from "@/lib/db/schema";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const totalScrobbles = await db.$count(scrobbles);

    const uniqueArtistsResult = await db
      .select({ count: sql<number>`count(distinct ${scrobbles.artistName})` })
      .from(scrobbles).get();

    const uniqueTracksResult = await db
      .select({ count: sql<number>`count(distinct ${scrobbles.trackName})` })
      .from(scrobbles).get();

    const listeningDaysResult = await db
      .select({
        count: sql<number>`count(distinct date(${scrobbles.playedAt} / 1000, 'unixepoch'))`,
      })
      .from(scrobbles).get();

    const listeningDays = listeningDaysResult?.count ?? 0;

    return NextResponse.json({
      totalScrobbles,
      uniqueArtists: uniqueArtistsResult?.count ?? 0,
      uniqueTracks: uniqueTracksResult?.count ?? 0,
      listeningDays,
      avgTracksPerDay: listeningDays > 0 ? Math.round(totalScrobbles / listeningDays) : 0,
    });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
