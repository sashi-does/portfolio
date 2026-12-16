import { toDay } from "../ui/month-heatmap";
import YearHeatmap, { type YearData } from "../ui/year-heatmap";

const USERNAME = "sashi-does";
const PROFILE_URL = `https://leetcode.com/u/${USERNAME}/`;

const QUERY = `query($u: String!) {
  allQuestionsCount { difficulty count }
  matchedUser(username: $u) {
    submitStats { acSubmissionNum { difficulty count } }
    userCalendar { activeYears }
  }
}`;

const YEAR_QUERY = `query($u: String!, $y: Int) {
  matchedUser(username: $u) { userCalendar(year: $y) { submissionCalendar } }
}`;

async function leetcode(query: string, variables: Record<string, unknown>) {
  const res = await fetch("https://leetcode.com/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json", Referer: "https://leetcode.com" },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 3600 },
  });
  return (await res.json()).data;
}

/** One year's submission calendar as [day, count] pairs. */
async function getYear(year: number): Promise<YearData> {
  const cal = (await leetcode(YEAR_QUERY, { u: USERNAME, y: year }))?.matchedUser?.userCalendar;
  const counts = new Map<number, number>();
  for (const [ts, n] of Object.entries(JSON.parse(cal?.submissionCalendar ?? "{}") as Record<string, number>)) {
    const day = toDay(Number(ts));
    counts.set(day, (counts.get(day) ?? 0) + n);
  }
  return { year, days: [...counts] };
}

type Count = { difficulty: string; count: number };
type Stats = {
  total: Count[];
  solved: Count[];
  years: YearData[];
};

async function getStats(): Promise<Stats | null> {
  try {
    const data = await leetcode(QUERY, { u: USERNAME });
    const user = data?.matchedUser;
    if (!user) return null;
    const activeYears: number[] = [...user.userCalendar.activeYears].sort((x: number, y: number) => y - x);
    return {
      total: data.allQuestionsCount,
      solved: user.submitStats.acSubmissionNum,
      years: await Promise.all(activeYears.map(getYear)),
    };
  } catch {
    return null;
  }
}

const LEVELS = [
  { key: "Easy", label: "Easy", color: "#1cbaba", track: "#0e3a3a" },
  { key: "Medium", label: "Med.", color: "#ffb700", track: "#4a3a0d" },
  { key: "Hard", label: "Hard", color: "#f63737", track: "#4a1616" },
];

/** LeetCode-style ring: one arc per difficulty, sized by its question count and filled by how many are solved. */
function Ring({ solved, total }: { solved: Record<string, number>; total: Record<string, number> }) {
  const r = 52;
  const C = 2 * Math.PI * r;
  const gap = 10;
  const all = LEVELS.reduce((sum, l) => sum + total[l.key], 0);
  let offset = 0;

  return (
    <div className="relative h-[128px] w-[128px] shrink-0">
      <svg viewBox="0 0 128 128" className="h-full w-full -rotate-90">
        {LEVELS.map((l) => {
          const seg = (C * total[l.key]) / all - gap;
          const fill = Math.max(seg * (solved[l.key] / total[l.key]), 0.01);
          const start = offset;
          offset += seg + gap;
          return (
            <g key={l.key} fill="none" strokeWidth="5" strokeLinecap="round">
              <circle cx="64" cy="64" r={r} stroke={l.track} strokeDasharray={`${seg} ${C}`} strokeDashoffset={-start} />
              <circle cx="64" cy="64" r={r} stroke={l.color} strokeDasharray={`${fill} ${C}`} strokeDashoffset={-start} />
            </g>
          );
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <p className="text-2xl font-semibold text-white">
          {solved.All}
          <span className="text-sm font-normal text-neutral-500">/{total.All}</span>
        </p>
        <p className="mt-0.5 text-xs text-neutral-400">Solved</p>
      </div>
    </div>
  );
}

export default async function LeetCode() {
  const stats = await getStats();

  if (!stats) {
    return (
      <p className="text-sm text-neutral-500">
        LeetCode stats couldn&apos;t load.{" "}
        <a href={PROFILE_URL} target="_blank" rel="noopener noreferrer" className="text-amber-400 hover:underline">
          See my profile
        </a>
        .
      </p>
    );
  }

  const toRecord = (list: Count[]) => Object.fromEntries(list.map((c) => [c.difficulty, c.count]));
  const solved = toRecord(stats.solved);
  const total = toRecord(stats.total);
  return (
    <div>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
        <div className="flex shrink-0 items-center gap-4 sm:w-[150px] sm:flex-col">
          <Ring solved={solved} total={total} />
          <div className="flex w-[120px] flex-col gap-1.5 sm:w-full">
            {LEVELS.map((l) => (
              <div key={l.key} className="flex justify-between rounded-md bg-neutral-900 px-2.5 py-1 text-xs">
                <span style={{ color: l.color }}>{l.label}</span>
                <span className="text-neutral-200">
                  {solved[l.key]}
                  <span className="text-neutral-500">/{total[l.key]}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <YearHeatmap years={stats.years} unit="submissions" compact />
        </div>
      </div>
    </div>
  );
}
