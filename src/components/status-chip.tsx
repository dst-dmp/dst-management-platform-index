import { useEffect, useState } from "react";
import { sites } from "@/data/sites";

const timeFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Shanghai",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

export function StatusChip() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-3 font-mono text-[9px] tracking-[0.08em] text-[var(--muted)]">
      <span className="flex items-center gap-1.5">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inset-0 animate-ping rounded-full status-ping [animation-duration:3s]" />
          <span className="relative h-1.5 w-1.5 rounded-full status-dot" />
        </span>
        <span>{sites.length} SITES</span>
      </span>

      <span className="h-2.5 w-px bg-[var(--line)]" />

      <span className="hidden tabular-nums text-[var(--faint)] sm:block">
        {timeFormatter.format(now)}
        <span className="ml-1 text-[8px] tracking-[0.14em] text-[var(--faint)] opacity-70">
          CST
        </span>
      </span>
    </div>
  );
}
