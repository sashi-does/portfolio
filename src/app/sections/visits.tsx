"use client";

import { useEffect, useState } from "react";

export default function TotalVisits() {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    setTime(new Date());
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!time) return null;
  const h = time.getHours();

  return (
    <div className="fixed top-12 right-3 z-50 rounded-md bg-neutral-900/90 px-3 py-1 font-mono text-xs text-neutral-400 select-none">
      {h % 12 === 0 ? 12 : h % 12}:{time.getMinutes().toString().padStart(2, "0")}:
      {time.getSeconds().toString().padStart(2, "0")} {h >= 12 ? "PM" : "AM"}
    </div>
  );
}
