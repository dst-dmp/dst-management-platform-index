import { useEffect, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { Brand } from "@/components/brand";
import { MinimalBackdrop } from "@/components/minimal-backdrop";
import { SiteCarousel } from "@/components/site-carousel";
import { StatusChip } from "@/components/status-chip";
import { ThemeSwitch } from "@/components/theme-switch";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { sites } from "@/data/sites";
import { usePerPage } from "@/hooks/use-per-page";
import { useTheme } from "@/hooks/use-theme";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const pad = (value: number) => String(value).padStart(2, "0");

export default function App() {
  const { mode, setMode } = useTheme();
  const perPage = usePerPage();
  const pageCount = Math.max(1, Math.ceil(sites.length / perPage));
  const [page, setPage] = useState(0);
  const [active, setActive] = useState<number | null>(null);

  const currentPage = Math.min(page, pageCount - 1);

  useEffect(() => {
    if (page > pageCount - 1) setPage(pageCount - 1);
  }, [page, pageCount]);

  useEffect(() => {
    setActive(null);
  }, [currentPage]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        setPage((value) => Math.min(value + 1, pageCount - 1));
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setPage((value) => Math.max(value - 1, 0));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [pageCount]);

  const displayNumber =
    active === null ? pad(currentPage + 1) : pad(active + 1);
  const figureLabel =
    active === null
      ? `PAGE ${pad(currentPage + 1)} / ${pad(pageCount)}`
      : sites[active].tag;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex h-[100dvh] min-h-0 w-full flex-col overflow-hidden bg-[var(--canvas)] text-[var(--ink)]">
        <MinimalBackdrop />

        <div className="page-frame relative z-10">
          <motion.header
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="app-header"
          >
            <Brand />
            <div className="header-actions">
              <div className="header-status">
                <StatusChip />
              </div>
              <ThemeSwitch mode={mode} onChange={setMode} />
            </div>
          </motion.header>

          <main className="app-main">
            <motion.section
              className="hero"
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.1 } },
              }}
            >
              <motion.div className="hero-copy" variants={{ hidden: {}, show: {} }}>
                <motion.div
                  className="eyebrow"
                  variants={{
                    hidden: { opacity: 0, y: 8 },
                    show: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.6, ease: EASE },
                    },
                  }}
                >
                  <span aria-hidden className="eyebrow-dot" />
                  <span>MIRACLE · 导航页</span>
                </motion.div>

                <motion.h1
                  className="hero-title"
                  variants={{
                    hidden: {},
                    show: { transition: { staggerChildren: 0.08 } },
                  }}
                >
                  <motion.span
                    className="block"
                    variants={{
                      hidden: { opacity: 0, y: 18 },
                      show: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.7, ease: EASE },
                      },
                    }}
                  >
                    所有入口，
                  </motion.span>
                  <motion.span
                    className="block"
                    variants={{
                      hidden: { opacity: 0, y: 18 },
                      show: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.7, ease: EASE },
                      },
                    }}
                  >
                    <span className="text-[var(--accent)]">一处抵达。</span>
                  </motion.span>
                </motion.h1>

                <p className="hero-sub">
                  <TextGenerateEffect
                    phrases={[
                      `${sites.length} 个站点，一条路径。`,
                      "开服、翻文档，或只是找一个安静的房间。",
                    ]}
                    delay={0.55}
                  />
                </p>
              </motion.div>

              <motion.div
                aria-hidden
                className="hero-figure"
                variants={{
                  hidden: { opacity: 0 },
                  show: {
                    opacity: 1,
                    transition: { duration: 0.8, delay: 0.15 },
                  },
                }}
              >
                <div className="hero-number-wrap">
                  <motion.span
                    key={displayNumber}
                    className="hero-number"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    {displayNumber}
                  </motion.span>
                </div>
                <span
                  className={
                    active === null
                      ? "hero-figure-label"
                      : "hero-figure-label is-active"
                  }
                >
                  {figureLabel}
                </span>
              </motion.div>
            </motion.section>

            <SiteCarousel
              sites={sites}
              perPage={perPage}
              page={currentPage}
              pageCount={pageCount}
              onPageChange={setPage}
              onActiveChange={setActive}
            />
          </main>

          <motion.footer
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="app-footer"
          >
            <span>MIRACLE</span>
            <span className="footer-mid">INDEX</span>
            <div className="footer-keys">
              <span>← → 切换</span>
              <span aria-hidden className="footer-sep">
                ·
              </span>
              <span>Built with love by miracle</span>
            </div>
            <span className="footer-touch">左右滑动切换</span>
          </motion.footer>
        </div>
      </div>
    </MotionConfig>
  );
}
