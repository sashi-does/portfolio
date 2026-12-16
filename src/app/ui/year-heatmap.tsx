"use client";

import { useState } from "react";
import MonthHeatmap from "./month-heatmap";

/** One year of activity as [day number, count] pairs (see `toDay`). */
export type YearData = { year: number; days: [number, number][] };

function summary(days: [number, number][]) {
  const active = days.filter(([, n]) => n > 0).map(([d]) => d).sort((a, b) => a - b);
  let longest = 0;
  let run = 0;
  active.forEach((d, i) => {
    run = i > 0 && d === active[i - 1] + 1 ? run + 1 : 1;
    longest = Math.max(longest, run);
  });
  return { activeDays: active.length, longest };
}

/** Month heatmap with one button per year (newest first, selected by default). */
export default function YearHeatmap({ years, unit, compact }: { years: YearData[]; unit: string; compact?: boolean }) {
  const [active, setActive] = useState(0);
  const y = years[active];
  if (!y) return null;
  const { activeDays, longest } = summary(y.days);

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1">
          {years.map((yr, i) => (
            <button
              key={yr.year}
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              className={`rounded px-2 py-0.5 text-xs transition ${
                i === active ? "bg-neutral-800 text-white" : "text-neutral-500 hover:text-neutral-300"
              }`}
            >
              {yr.year}
            </button>
          ))}
        </div>
        <p className="text-xs text-neutral-500">
          {activeDays} active days · longest streak {longest} {longest === 1 ? "day" : "days"}
        </p>
      </div>
      <MonthHeatmap counts={new Map(y.days)} unit={unit} year={y.year} compact={compact} />
    </div>
  );
}
