import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion, type Variants } from "framer-motion";
import { Brand } from "@/components/brand";
import { MinimalBackdrop } from "@/components/minimal-backdrop";
import { SiteEntry } from "@/components/site-entry";
import { StatusChip } from "@/components/status-chip";
import { ThemeSwitch } from "@/components/theme-switch";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { sites } from "@/data/sites";
import { useTheme } from "@/hooks/use-theme";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const gridVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.055, delayChildren: 0.32 },
  },
};

const entryVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE },
  },
};

export default function App() {
  const { mode, setMode } = useTheme();
  const [active, setActive] = useState<number | null>(null);
  const [keyboardMode, setKeyboardMode] = useState(false);
  const activeRef = useRef(-1);
  const keyboardRef = useRef(false);
  const linksRef = useRef<Array<HTMLAnchorElement | null>>([]);

  const select = (index: number) => {
    activeRef.current = index;
    setActive(index);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable ||
          target.closest("button"))
      ) {
        return;
      }

      const step =
        event.key === "ArrowRight" || event.key === "ArrowDown"
          ? 1
          : event.key === "ArrowLeft" || event.key === "ArrowUp"
            ? -1
            : 0;

      if (step !== 0) {
        event.preventDefault();
        keyboardRef.current = true;
        setKeyboardMode(true);

        const current = activeRef.current;
        const next =
          current < 0
            ? step > 0
              ? 0
              : sites.length - 1
            : (current + step + sites.length) % sites.length;

        select(next);
        return;
      }

      if (event.key === "Enter" && keyboardRef.current) {
        if (document.activeElement instanceof HTMLAnchorElement) return;
        const current = activeRef.current;
        if (current >= 0) {
          event.preventDefault();
          linksRef.current[current]?.click();
        }
        return;
      }

      if (event.key === "Escape") {
        keyboardRef.current = false;
        setKeyboardMode(false);
        activeRef.current = -1;
        setActive(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const displayNumber =
    active === null ? "06" : String(active + 1).padStart(2, "0");
  const figureLabel = active === null ? "SELECT AN ENTRY" : sites[active].tag;

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="relative flex h-[100dvh] min-h-0 w-full flex-col overflow-hidden bg-[var(--canvas)] text-[var(--ink)]"
        onMouseMove={() => {
          if (keyboardRef.current) {
            keyboardRef.current = false;
            setKeyboardMode(false);
          }
        }}
      >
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
                      "六个站点，一条路径。",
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

            <section className="index-section">
              <div className="index-head">
                <h2 className="index-label">
                  站点索引 <span className="index-label-en">/ INDEX</span>
                </h2>
                <span>{String(sites.length).padStart(2, "0")} ENTRIES</span>
              </div>

              <motion.nav
                aria-label="站点导航"
                variants={gridVariants}
                initial="hidden"
                animate="show"
                className="index-grid"
                onMouseLeave={() => {
                  if (!keyboardRef.current) {
                    activeRef.current = -1;
                    setActive(null);
                  }
                }}
              >
                {sites.map((site, index) => (
                  <SiteEntry
                    key={site.id}
                    site={site}
                    index={index}
                    active={active === index}
                    showActive={keyboardMode}
                    onActivate={() => select(index)}
                    linkRef={(element) => {
                      linksRef.current[index] = element;
                    }}
                    variants={entryVariants}
                  />
                ))}
              </motion.nav>
            </section>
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
              <span>Built with love by miracle</span>
            </div>
            <span className="footer-touch">轻触卡片进入</span>
          </motion.footer>
        </div>
      </div>
    </MotionConfig>
  );
}
