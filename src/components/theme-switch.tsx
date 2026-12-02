import { motion } from "framer-motion";
import { Monitor, Moon, Sun, type LucideIcon } from "lucide-react";
import type { ThemeMode } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";

type Option = {
  value: ThemeMode;
  label: string;
  icon: LucideIcon;
};

const OPTIONS: Option[] = [
  { value: "system", label: "跟随系统", icon: Monitor },
  { value: "light", label: "明亮", icon: Sun },
  { value: "dark", label: "黑暗", icon: Moon },
];

type Props = {
  mode: ThemeMode;
  onChange: (mode: ThemeMode) => void;
};

export function ThemeSwitch({ mode, onChange }: Props) {
  return (
    <div className="theme-switch" role="group" aria-label="主题模式">
      {OPTIONS.map(({ value, label, icon: Icon }) => {
        const selected = mode === value;

        return (
          <button
            key={value}
            type="button"
            data-theme-option={value}
            className={cn("theme-option", selected && "is-on")}
            aria-label={label}
            aria-pressed={selected}
            title={label}
            onClick={() => onChange(value)}
          >
            {selected && (
              <motion.span
                layoutId="theme-thumb"
                className="theme-thumb"
                transition={{ type: "spring", stiffness: 480, damping: 36 }}
              />
            )}
            <Icon aria-hidden className="theme-icon" strokeWidth={1.7} />
          </button>
        );
      })}
    </div>
  );
}
