import { cn } from "@/lib/utils";

/**
 * Neutral, low-contrast spotlight for the light canvas. It reads as a soft
 * wash of white light rather than a coloured beam.
 */
export function Spotlight({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 560"
      preserveAspectRatio="none"
      fill="none"
      className={cn("pointer-events-none absolute", className)}
    >
      <defs>
        <radialGradient id="minimal-spotlight" cx="50%" cy="0%" r="72%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#ffffff" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse
        cx="600"
        cy="-40"
        rx="620"
        ry="360"
        fill="url(#minimal-spotlight)"
      />
    </svg>
  );
}
