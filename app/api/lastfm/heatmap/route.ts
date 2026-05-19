import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { scrobbles } from "@/lib/db/schema";
import { sql, gte } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    // Last 52 weeks of data
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

    const rows = await db
      .select({
        date: sql<string>`date(${scrobbles.playedAt} / 1000, 'unixepoch')`,
        count: sql<number>`count(*)`,
      })
      .from(scrobbles)
      .where(gte(scrobbles.playedAt, oneYearAgo))
      .groupBy(sql`date(${scrobbles.playedAt} / 1000, 'unixepoch')`)
      .orderBy(sql`date(${scrobbles.playedAt} / 1000, 'unixepoch')`);

    const maxCount = Math.max(...rows.map((r) => r.count), 1);

    const data = rows.map((row) => ({
      date: row.date,
      count: row.count,
      level: Math.min(4, Math.ceil((row.count / maxCount) * 4)) as 0 | 1 | 2 | 3 | 4,
    }));

    return NextResponse.json({ data, maxCount });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
