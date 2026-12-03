import type { MouseEvent } from "react";
import { motion, type MotionStyle, type Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Site } from "@/data/sites";

type Props = {
  site: Site;
  index: number;
  onActivate: () => void;
  variants: Variants;
  tabIndex?: number;
};

export function SiteEntry({ site, index, onActivate, variants, tabIndex }: Props) {
  const handlePointerMove = (event: MouseEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--mx",
      `${event.clientX - rect.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--my",
      `${event.clientY - rect.top}px`,
    );
  };

  return (
    <motion.a
      variants={variants}
      href={site.href}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={tabIndex}
      draggable={false}
      aria-label={`${site.title} — ${site.description}`}
      onMouseMove={handlePointerMove}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      className="entry group"
      style={
        {
          "--mx": "50%",
          "--my": "50%",
        } as unknown as MotionStyle
      }
    >
      <span aria-hidden className="entry-spotlight" />
      <span aria-hidden className="entry-rule" />

      <div className="entry-top">
        <span className="entry-index">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span aria-hidden className="entry-sep" />
        <span className="entry-tag">{site.tag}</span>
        <ArrowUpRight
          aria-hidden
          className="entry-arrow"
          strokeWidth={1.6}
        />
      </div>

      <div className="entry-body">
        <h2 className="entry-title">{site.title}</h2>
        <p className="entry-desc">{site.description}</p>
      </div>

      <span className="entry-domain">{site.domain}</span>
    </motion.a>
  );
}
