import { motion } from "motion/react";

function ToggleIcon({ isOpen, color }: { isOpen: boolean; color: string }) {
  return (
    <motion.div
      animate={{ rotate: isOpen ? 90 : 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      style={{ color }}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-8 w-8"
        aria-hidden="true"
      >
        <motion.path
          initial={false}
          transition={{ duration: 0.25 }}
          animate={{ d: isOpen ? "M 6 6 L 18 18" : "M 4 9 L 20 9" }}
        />
        <motion.path
          initial={false}
          transition={{ duration: 0.25 }}
          animate={{ d: isOpen ? "M 6 18 L 18 6" : "M 4 15 L 20 15" }}
        />
      </svg>
    </motion.div>
  );
}

export default ToggleIcon;
