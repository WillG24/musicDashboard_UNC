import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { scrobbles } from "@/lib/db/schema";
import { sql, gte } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const threeMonthsAgo = new Date();
    threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);

    const rows = await db
      .select({
        week: sql<string>`strftime('%Y-%W', ${scrobbles.playedAt} / 1000, 'unixepoch')`,
        count: sql<number>`count(*)`,
      })
      .from(scrobbles)
      .where(gte(scrobbles.playedAt, threeMonthsAgo))
      .groupBy(sql`strftime('%Y-%W', ${scrobbles.playedAt} / 1000, 'unixepoch')`)
      .orderBy(sql`strftime('%Y-%W', ${scrobbles.playedAt} / 1000, 'unixepoch')`);

    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
