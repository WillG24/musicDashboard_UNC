"use client";

import { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Skeleton } from "@/components/ui/skeleton";

interface WeekData {
  week: string;
  count: number;
}

function formatWeek(week: string): string {
  // week is "YYYY-WW"
  const [year, w] = week.split("-");
  const date = new Date(parseInt(year), 0, 1 + (parseInt(w) - 1) * 7);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function WeeklyChart() {
  const [data, setData] = useState<WeekData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/lastfm/weekly");
        if (!res.ok) throw new Error("Failed");
        const json = await res.json();
        setData(json.slice(-12)); // last 12 weeks
      } catch {
        setData([]);
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, []);

  if (isLoading) return <Skeleton className="h-32 w-full" />;

  if (data.length === 0) {
    return (
      <p className="text-[10px] text-text-muted font-mono text-center py-8">
        Sync more tracks to see weekly data
      </p>
    );
  }

  const formatted = data.map((d) => ({
    week: formatWeek(d.week),
    count: d.count,
  }));

  return (
    <ResponsiveContainer width="100%" height={120}>
      <BarChart data={formatted} margin={{ top: 4, right: 0, bottom: 0, left: -20 }}>
        <XAxis
          dataKey="week"
          tick={{ fill: "hsl(210 10% 40%)", fontSize: 8, fontFamily: "var(--font-mono)" }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: "hsl(210 10% 40%)", fontSize: 8, fontFamily: "var(--font-mono)" }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip
          contentStyle={{
            background: "hsl(220 13% 9%)",
            border: "1px solid hsl(220 10% 18%)",
            borderRadius: "6px",
            fontSize: "10px",
            fontFamily: "var(--font-mono)",
            color: "hsl(210 30% 92%)",
          }}
          cursor={{ fill: "hsl(220 10% 18%)" }}
          formatter={(value: number) => [`${value} tracks`, "Scrobbles"]}
        />
        <Bar
          dataKey="count"
          fill="hsl(350 85% 60%)"
          radius={[2, 2, 0, 0]}
          opacity={0.8}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
