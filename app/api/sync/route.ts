import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { scrobbles, syncState } from "@/lib/db/schema";
import { getRecentTracksForSync } from "@/lib/lastfm/client";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function POST() {
  const username = process.env.LASTFM_USERNAME;
  if (!username) {
    return NextResponse.json({ error: "LASTFM_USERNAME not configured" }, { status: 500 });
  }

  try {
    const lastSyncRow = await db
      .select()
      .from(syncState)
      .where(eq(syncState.key, "last_sync_timestamp"))
      .get();

    const lastSync = lastSyncRow ? parseInt(lastSyncRow.value) : undefined;

    let totalInserted = 0;
    let page = 1;
    let totalPages = 1;

    do {
      const { tracks, totalPages: pages } = await getRecentTracksForSync(username, lastSync, page);
      totalPages = pages;

      const toInsert = tracks
        .filter((t) => t.date)
        .map((t) => ({
          trackName: t.name,
          artistName: typeof t.artist === "string" ? t.artist : t.artist["#text"],
          albumName: t.album?.["#text"] ?? null,
          albumArt: t.image?.find((i: { size: string }) => i.size === "extralarge")?.["#text"] ?? null,
          playedAt: new Date(parseInt(t.date!.uts) * 1000),
          lastfmUrl: t.url ?? null,
        }));

      if (toInsert.length > 0) {
        for (let i = 0; i < toInsert.length; i += 50) {
          const batch = toInsert.slice(i, i + 50);
          await db.insert(scrobbles).values(batch).onConflictDoNothing();
          totalInserted += batch.length;
        }
      }

      page++;
      if (page <= totalPages) await new Promise((r) => setTimeout(r, 200));
    } while (page <= totalPages && page <= 10);

    const now = Math.floor(Date.now() / 1000);
    await db
      .insert(syncState)
      .values({ key: "last_sync_timestamp", value: String(now) })
      .onConflictDoUpdate({
        target: syncState.key,
        set: { value: String(now), updatedAt: new Date().toISOString() },
      });

    return NextResponse.json({ success: true, inserted: totalInserted });
  } catch (error) {
    console.error("[sync] Error:", error);
    return NextResponse.json({ error: "Sync failed", detail: String(error) }, { status: 500 });
  }
}

export async function GET() {
  try {
    const lastSyncRow = await db
      .select()
      .from(syncState)
      .where(eq(syncState.key, "last_sync_timestamp"))
      .get();

    const totalCount = await db.$count(scrobbles);

    return NextResponse.json({
      lastSync: lastSyncRow ? new Date(parseInt(lastSyncRow.value) * 1000) : null,
      totalScrobbles: totalCount,
    });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
