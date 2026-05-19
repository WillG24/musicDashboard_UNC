"use client";

import { useState, useEffect } from "react";
import { Skeleton } from "@/components/ui/skeleton";

interface HeatmapDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

const LEVEL_COLORS = [
  "bg-surface-elevated",           // 0 - empty
  "bg-accent/20",                  // 1 - low
  "bg-accent/40",                  // 2 - medium
  "bg-accent/70",                  // 3 - high
  "bg-accent",                     // 4 - max
];

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const DAYS = ["Mon","","Wed","","Fri","",""];

function buildGrid(data: HeatmapDay[]) {
  const map = new Map(data.map((d) => [d.date, d]));
  const today = new Date();
  const grid: (HeatmapDay | null)[][] = [];

  // Build 52 weeks, starting from ~1 year ago
  const start = new Date(today);
  start.setFullYear(start.getFullYear() - 1);
  // Move to nearest Sunday
  start.setDate(start.getDate() - start.getDay());

  let current = new Date(start);
  for (let week = 0; week < 53; week++) {
    const col: (HeatmapDay | null)[] = [];
    for (let day = 0; day < 7; day++) {
      if (current > today) {
        col.push(null);
      } else {
        const dateStr = current.toISOString().split("T")[0];
        col.push(map.get(dateStr) ?? { date: dateStr, count: 0, level: 0 });
      }
      current.setDate(current.getDate() + 1);
    }
    grid.push(col);
  }

  return { grid, start };
}

function getMonthLabels(start: Date) {
  const labels: { label: string; col: number }[] = [];
  const current = new Date(start);
  let lastMonth = -1;

  for (let week = 0; week < 53; week++) {
    const month = current.getMonth();
    if (month !== lastMonth) {
      labels.push({ label: MONTHS[month], col: week });
      lastMonth = month;
    }
    current.setDate(current.getDate() + 7);
  }
  return labels;
}

export function Heatmap() {
  const [data, setData] = useState<HeatmapDay[]>([]);
  const [maxCount, setMaxCount] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [tooltip, setTooltip] = useState<{ date: string; count: number } | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/lastfm/heatmap");
        if (!res.ok) throw new Error("Failed");
        const json = await res.json();
        setData(json.data ?? []);
        setMaxCount(json.maxCount ?? 1);
      } catch {
        setData([]);
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, []);

  if (isLoading) {
    return <Skeleton className="h-24 w-full" />;
  }

  const { grid, start } = buildGrid(data);
  const monthLabels = getMonthLabels(start);

  return (
    <div className="overflow-x-auto">
      <div className="inline-block min-w-full">
        {/* Month labels */}
        <div className="flex mb-1 ml-8">
          {monthLabels.map(({ label, col }) => (
            <div
              key={`${label}-${col}`}
              className="text-[8px] text-text-muted font-mono absolute"
              style={{ marginLeft: `${col * 11}px` }}
            >
              {label}
            </div>
          ))}
        </div>

        <div className="flex gap-1 mt-4">
          {/* Day labels */}
          <div className="flex flex-col gap-0.5 mr-1">
            {DAYS.map((day, i) => (
              <div key={i} className="h-2 text-[7px] text-text-muted font-mono flex items-center">
                {day}
              </div>
            ))}
          </div>

          {/* Grid */}
          <div className="flex gap-0.5">
            {grid.map((week, wi) => (
              <div key={wi} className="flex flex-col gap-0.5">
                {week.map((day, di) => (
                  <div
                    key={di}
                    className={`w-2 h-2 rounded-sm cursor-pointer transition-opacity hover:opacity-80 ${
                      day ? LEVEL_COLORS[day.level] : "opacity-0"
                    }`}
                    onMouseEnter={() => day && day.count > 0 && setTooltip({ date: day.date, count: day.count })}
                    onMouseLeave={() => setTooltip(null)}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Legend + tooltip */}
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-1">
            <span className="text-[8px] text-text-muted font-mono">Less</span>
            {LEVEL_COLORS.map((color, i) => (
              <div key={i} className={`w-2 h-2 rounded-sm ${color}`} />
            ))}
            <span className="text-[8px] text-text-muted font-mono">More</span>
          </div>

          {tooltip && (
            <div className="text-[9px] text-text-secondary font-mono">
              <span className="text-accent">{tooltip.count}</span> tracks on {tooltip.date}
            </div>
          )}

          {!tooltip && (
            <span className="text-[8px] text-text-muted font-mono">
              max {maxCount}/day
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
