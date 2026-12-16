"use client";

import { useState } from "react";

type Tab = { label: string; href: string; hrefLabel: string; content: React.ReactNode };

/** Segmented toggle that shows one panel at a time, with the selected tab's profile link on the right. */
export default function Tabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(0);
  const tab = tabs[active];

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-4">
        <div role="tablist" className="inline-flex rounded-md border border-neutral-800 p-0.5">
          {tabs.map((t, i) => (
            <button
              key={t.label}
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`rounded px-3 py-1 text-sm transition ${
                i === active ? "bg-neutral-800 text-white" : "text-neutral-500 hover:text-neutral-300"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <a
          href={tab.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-neutral-500 hover:text-amber-400"
        >
          {tab.hrefLabel}
        </a>
      </div>
      {tabs.map((t, i) => (
        <div key={t.label} role="tabpanel" hidden={i !== active}>
          {t.content}
        </div>
      ))}
    </div>
  );
}
