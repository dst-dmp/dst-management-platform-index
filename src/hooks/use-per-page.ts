import { useEffect, useState } from "react";

const WIDE_QUERY = "(min-width: 1024px)";
const MEDIUM_QUERY = "(min-width: 640px)";

function readPerPage(): number {
  if (typeof window === "undefined") return 3;
  if (window.matchMedia(WIDE_QUERY).matches) return 3;
  if (window.matchMedia(MEDIUM_QUERY).matches) return 2;
  return 1;
}

/**
 * How many entries share one "page" of the carousel.
 * Mirrors the width breakpoints used by the surrounding layout.
 */
export function usePerPage() {
  const [perPage, setPerPage] = useState(readPerPage);

  useEffect(() => {
    const queries = [
      window.matchMedia(WIDE_QUERY),
      window.matchMedia(MEDIUM_QUERY),
    ];
    const update = () => setPerPage(readPerPage());

    update();
    queries.forEach((query) => query.addEventListener("change", update));
    window.addEventListener("resize", update);
    return () => {
      queries.forEach((query) => query.removeEventListener("change", update));
      window.removeEventListener("resize", update);
    };
  }, []);

  return perPage;
}
