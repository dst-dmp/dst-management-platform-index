import { useEffect, useRef, useState, type WheelEvent } from "react";
import {
  animate,
  motion,
  useMotionValue,
  type PanInfo,
  type Variants,
} from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SiteEntry } from "@/components/site-entry";
import type { Site } from "@/data/sites";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SPRING = { type: "spring", stiffness: 260, damping: 30, mass: 0.9 } as const;

const pageVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.3 } },
};

const entryVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

const pad = (value: number) => String(value).padStart(2, "0");

type Props = {
  sites: Site[];
  perPage: number;
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  onActiveChange: (index: number | null) => void;
};

export function SiteCarousel({
  sites,
  perPage,
  page,
  pageCount,
  onPageChange,
  onActiveChange,
}: Props) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const draggedRef = useRef(false);
  const wheelAtRef = useRef(0);
  const [width, setWidth] = useState(0);
  const x = useMotionValue(0);
  const paged = pageCount > 1;

  useEffect(() => {
    const element = viewportRef.current;
    if (!element) return;

    const measure = () => setWidth(element.getBoundingClientRect().width);
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!width) return;
    const controls = animate(x, -page * width, SPRING);
    return () => controls.stop();
  }, [page, width, x]);

  const goTo = (next: number) => {
    const clamped = Math.min(Math.max(next, 0), pageCount - 1);
    if (clamped !== page) onPageChange(clamped);
    else if (width) animate(x, -clamped * width, SPRING);
  };

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    // Swallow the click that follows a drag so cards don't navigate by accident.
    draggedRef.current = true;
    window.setTimeout(() => {
      draggedRef.current = false;
    }, 80);

    if (!width) return;

    const threshold = Math.min(width * 0.18, 110);
    const committed =
      Math.abs(info.offset.x) > threshold || Math.abs(info.velocity.x) > 420;

    if (!committed) {
      animate(x, -page * width, SPRING);
      return;
    }

    goTo(info.offset.x < 0 ? page + 1 : page - 1);
  };

  const handleWheel = (event: WheelEvent<HTMLDivElement>) => {
    if (!paged) return;
    if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    if (Math.abs(event.deltaX) < 16) return;

    const now = performance.now();
    if (now - wheelAtRef.current < 360) return;
    wheelAtRef.current = now;

    goTo(page + (event.deltaX > 0 ? 1 : -1));
  };

  return (
    <section className="index-section">
      <div className="index-head">
        <h2 className="index-label">
          站点索引 <span className="index-label-en">/ INDEX</span>
        </h2>

        <div className="index-controls">
          <span>{pad(sites.length)} ENTRIES</span>

          {paged && (
            <>
              <span aria-hidden className="head-sep" />
              <span className="pager-count" aria-live="polite">
                {pad(page + 1)} / {pad(pageCount)}
              </span>
              <div className="pager-arrows">
                <button
                  type="button"
                  className="pager-arrow"
                  onClick={() => goTo(page - 1)}
                  disabled={page === 0}
                  aria-label="上一组站点"
                >
                  <ChevronLeft aria-hidden strokeWidth={1.6} />
                </button>
                <button
                  type="button"
                  className="pager-arrow"
                  onClick={() => goTo(page + 1)}
                  disabled={page === pageCount - 1}
                  aria-label="下一组站点"
                >
                  <ChevronRight aria-hidden strokeWidth={1.6} />
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      <div
        ref={viewportRef}
        className="index-pager"
        onWheel={handleWheel}
        role="group"
        aria-roledescription="carousel"
        aria-label="站点索引，可左右切换"
      >
        <motion.div
          className="pager-track"
          style={{ x }}
          drag={paged ? "x" : false}
          dragConstraints={{ left: -(pageCount - 1) * width, right: 0 }}
          dragElastic={0.08}
          dragMomentum={false}
          onDragStart={() => onActiveChange(null)}
          onDragEnd={handleDragEnd}
          onClickCapture={(event) => {
            if (!draggedRef.current) return;
            event.preventDefault();
            event.stopPropagation();
          }}
          onMouseLeave={() => onActiveChange(null)}
        >
          {Array.from({ length: pageCount }, (_, pageIndex) => {
            const start = pageIndex * perPage;
            const entries = sites.slice(start, start + perPage);
            const fillers = perPage - entries.length;

            return (
              <motion.div
                key={pageIndex}
                className="pager-page"
                style={{
                  gridTemplateColumns: `repeat(${perPage}, minmax(0, 1fr))`,
                }}
                initial="hidden"
                animate="show"
                variants={pageVariants}
                role="group"
                aria-roledescription="slide"
                aria-label={`第 ${pageIndex + 1} 组，共 ${pageCount} 组`}
                aria-hidden={pageIndex !== page}
              >
                {entries.map((site, index) => (
                  <SiteEntry
                    key={site.id}
                    site={site}
                    index={start + index}
                    onActivate={() => onActiveChange(start + index)}
                    variants={entryVariants}
                    tabIndex={pageIndex === page ? undefined : -1}
                  />
                ))}

                {Array.from({ length: fillers }, (_, index) => (
                  <div
                    key={`filler-${index}`}
                    aria-hidden
                    className="pager-filler"
                  />
                ))}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
