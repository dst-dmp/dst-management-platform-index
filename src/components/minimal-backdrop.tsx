import { Spotlight } from "@/components/ui/spotlight";

/**
 * Near-white canvas, a faint architectural grid and a single wash of light.
 * No colour, no texture, no decoration beyond the structure itself.
 */
export function MinimalBackdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[var(--canvas)]" />
      <div className="bg-grid absolute inset-0" />
      <Spotlight className="spotlight left-1/2 top-0 h-[34rem] w-[75rem] max-w-[150vw] -translate-x-1/2" />
      <div className="absolute inset-x-0 top-0 h-px bg-[var(--line)]" />
    </div>
  );
}
