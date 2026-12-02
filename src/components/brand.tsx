export function Brand() {
  return (
    <div className="flex items-center gap-2.5">
      <span className="grid h-[22px] w-[22px] place-items-center rounded-[6px] bg-[var(--ink)]">
        <svg
          aria-hidden
          viewBox="0 0 20 20"
          fill="none"
          className="h-3 w-3 text-[var(--canvas)]"
        >
          <path
            d="M10 3.5v13M3.5 10h13"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      </span>

      <span className="text-[10.5px] font-semibold tracking-[0.26em] text-[var(--ink)]">
        MIRACLE
      </span>

      <span className="hidden h-3 w-px bg-[var(--line)] sm:block" />
      <span className="hidden font-mono text-[8.5px] tracking-[0.16em] text-[var(--faint)] sm:block">
        INDEX
      </span>
    </div>
  );
}
