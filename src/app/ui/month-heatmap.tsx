const DAY = 86_400_000;
const COLORS = ["#1a1a1a", "#92400e", "#d97706", "#f59e0b", "#fcd34d"];
const level = (n: number) => (n === 0 ? 0 : n <= 2 ? 1 : n <= 5 ? 2 : n <= 10 ? 3 : 4);

type Cell = { day: number; count: number } | null;

/** Day number (days since the Unix epoch, UTC) for a "YYYY-MM-DD" date or a Unix timestamp in seconds. */
export const toDay = (v: string | number) =>
  Math.floor((typeof v === "number" ? v * 1000 : Date.parse(`${v}T00:00:00Z`)) / DAY);

/** Twelve months split into week columns (Sunday on top): Jan–Dec of `year`, or the last 12 months. */
function buildMonths(counts: Map<number, number>, year?: number) {
  const today = Math.floor(Date.now() / DAY);
  const now = year ? new Date(Date.UTC(year, 11, 1)) : new Date(today * DAY);
  const months: { key: number; label: string; weeks: Cell[][] }[] = [];
  let total = 0;

  for (let i = 11; i >= 0; i--) {
    const first = Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i, 1) / DAY;
    const firstDate = new Date(first * DAY);
    if (first > today) break;
    const last = Math.min(Date.UTC(firstDate.getUTCFullYear(), firstDate.getUTCMonth() + 1, 0) / DAY, today);
    const weeks: Cell[][] = [];
    let week: Cell[] = Array(firstDate.getUTCDay()).fill(null);
    for (let d = first; d <= last; d++) {
      const count = counts.get(d) ?? 0;
      total += count;
      week.push({ day: d, count });
      if (week.length === 7) {
        weeks.push(week);
        week = [];
      }
    }
    if (week.length) weeks.push([...week, ...Array(7 - week.length).fill(null)]);
    months.push({ key: first, label: firstDate.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" }), weeks });
  }
  return { months, total };
}

const fmt = (day: number) =>
  new Date(day * DAY).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

export default function MonthHeatmap({
  counts,
  unit,
  year,
  compact = false,
}: {
  counts: Map<number, number>;
  unit: string;
  year?: number;
  /** Smaller squares, for when the heatmap shares a row with something else. */
  compact?: boolean;
}) {
  const cell = compact ? "h-[6px] w-[6px] rounded-[1px]" : "h-[8px] w-[8px] rounded-[2px]";
  const { months, total } = buildMonths(counts, year);

  return (
    <div className="overflow-x-auto">
      <div className={`flex min-w-max justify-between ${compact ? "gap-[3px]" : "gap-1.5"}`}>
        {months.map((m, i) => (
          // Phones only have room for the latest 6 months.
          <div key={m.key} className={`flex-col items-center ${i < months.length - 6 ? "hidden sm:flex" : "flex"}`}>
            <div className="flex gap-[2px]">
              {m.weeks.map((week, w) => (
                <div key={w} className="flex flex-col gap-[2px]">
                  {week.map((c, r) =>
                    c ? (
                      <div
                        key={r}
                        title={`${c.count} ${unit} on ${fmt(c.day)}`}
                        className={cell}
                        style={{ background: COLORS[level(c.count)] }}
                      />
                    ) : (
                      <div key={r} className={cell} />
                    ),
                  )}
                </div>
              ))}
            </div>
            <span className="mt-1.5 text-[11px] text-neutral-500">{m.label}</span>
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between text-xs text-neutral-500">
        <span>
          {total} {unit} {year ? `in ${year}` : "in the last year"}
        </span>
        <span className="flex items-center gap-1">
          Less
          {COLORS.map((c) => (
            <span key={c} className="h-[8px] w-[8px] rounded-[2px]" style={{ background: c }} />
          ))}
          More
        </span>
      </div>
    </div>
  );
}
