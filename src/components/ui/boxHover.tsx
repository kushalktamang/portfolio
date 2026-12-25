/* ── Selection Box Hover Effect ─────────────────────────────────────── */

import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

type BadgeColor = "blue" | "emerald" | "purple" | "amber" | "rose" | "cyan" | "indigo";

const BADGE_STYLES: Record<BadgeColor, { border: string; handle: string; bg: string }> = {
  blue: {
    border: "border-blue-600",
    handle: "bg-blue-500",
    bg: "bg-blue-500/5",
  },
  emerald: {
    border: "border-emerald-600",
    handle: "bg-emerald-500",
    bg: "bg-emerald-500/5",
  },
  purple: {
    border: "border-purple-600",
    handle: "bg-purple-500",
    bg: "bg-purple-500/5",
  },
  amber: {
    border: "border-amber-600",
    handle: "bg-amber-500",
    bg: "bg-amber-500/5",
  },
  rose: {
    border: "border-rose-600",
    handle: "bg-rose-500",
    bg: "bg-rose-500/5",
  },
  cyan: {
    border: "border-cyan-600",
    handle: "bg-cyan-500",
    bg: "bg-cyan-500/5",
  },
  indigo: {
    border: "border-indigo-600",
    handle: "bg-indigo-500",
    bg: "bg-indigo-500/5",
  },
};

const SelectionBadge = ({
  children,
  color = "blue",
}: {
  children: React.ReactNode;
  color?: BadgeColor;
}) => {
  const [hovered, setHovered] = useState(false);
  const styles = BADGE_STYLES[color];

  return (
    <span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative inline-block cursor-default px-1 py-0.5 transition-colors duration-200 hover:text-neutral-900 dark:hover:text-neutral-100"
    >
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 border ${styles.border} ${styles.bg}`}
          >
            <span className={`absolute -top-0.5 -left-0.5 size-1 ${styles.handle}`} />
            <span className={`absolute -top-0.5 -right-0.5 size-1 ${styles.handle}`} />
            <span className={`absolute -bottom-0.5 -left-0.5 size-1 ${styles.handle}`} />
            <span className={`absolute -right-0.5 -bottom-0.5 size-1 ${styles.handle}`} />
          </motion.span>
        )}
      </AnimatePresence>
      <span className="relative z-10">{children}</span>
    </span>
  );
};

export default SelectionBadge;
