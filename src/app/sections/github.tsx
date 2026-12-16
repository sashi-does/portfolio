import { toDay } from "../ui/month-heatmap";
import YearHeatmap, { type YearData } from "../ui/year-heatmap";

const USERNAME = "sashi-does";

/** Every year of contributions, newest first, from the same API the old calendar library used. */
async function getYears(): Promise<YearData[] | null> {
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${USERNAME}`, {
      next: { revalidate: 3600 },
    });
    const data: { contributions?: { date: string; count: number }[] } = await res.json();
    if (!data.contributions) return null;
    const byYear = new Map<number, [number, number][]>();
    for (const c of data.contributions) {
      const year = Number(c.date.slice(0, 4));
      if (!byYear.has(year)) byYear.set(year, []);
      byYear.get(year)!.push([toDay(c.date), c.count]);
    }
    return [...byYear].sort(([a], [b]) => b - a).map(([year, days]) => ({ year, days }));
  } catch {
    return null;
  }
}

export default async function GitHub() {
  const years = await getYears();
  return years ? (
    <YearHeatmap years={years} unit="contributions" />
  ) : (
    <p className="text-sm text-neutral-500">GitHub activity couldn&apos;t load.</p>
  );
}
