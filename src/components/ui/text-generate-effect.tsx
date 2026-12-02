import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  phrases: string[];
  className?: string;
  delay?: number;
};

/** Aceternity's TextGenerateEffect, tuned for CJK phrases (blur-in per chunk). */
export function TextGenerateEffect({ phrases, className, delay = 0.7 }: Props) {
  return (
    <motion.span
      className={cn("inline", className)}
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: {
          transition: { delayChildren: delay, staggerChildren: 0.16 },
        },
      }}
    >
      {phrases.map((phrase) => (
        <motion.span
          key={phrase}
          className="inline-block"
          variants={{
            hidden: { opacity: 0, y: 4, filter: "blur(6px)" },
            show: {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              transition: { duration: 0.75, ease: "easeOut" },
            },
          }}
        >
          {phrase}
        </motion.span>
      ))}
    </motion.span>
  );
}
