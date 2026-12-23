"use client";

import ExternalLink from "@/_assets/svg/externalLink";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { useState } from "react";

import { LINKS, SOCIAL_LINKS } from "./links";
import ToggleIcon from "./toggleIcon";

const fg = "text-fg";
const fgDim = "text-fg/35";
const fgIcon = "text-fg/50";
const bg = "bg-bg";
const pillBg = "bg-fg/6";

function MobileNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav>
      <div
        id="navbar-mobile"
        className="fixed top-[3vw] left-[3vw] right-[3vw] z-50 lg:hidden rounded-full bg-[#191C17] border border-fg/5"
      >
        <button
          onClick={() => setOpen((v) => !v)}
          className="w-full flex items-center justify-between px-[5vw] py-[3.5vw] rounded cursor-pointer"
          style={{
            background: pillBg,
          }}
        >
          <span
            className="font-instrument-serif font-normal text-2xl tracking-normal"
            style={{ color: fg }}
          >
            kushalktamang
          </span>
          <ToggleIcon isOpen={open} color={fgIcon} />
        </button>
      </div>

      {/* Full screen overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col lg:hidden bg-bg"
            style={{ backgroundColor: bg }}
          >
            <div className="flex-1 flex flex-col items-center justify-center mt-4">
              {LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: i * 0.07 + 0.08,
                    duration: 0.28,
                    ease: "easeOut",
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="font-playfairDisplay font-bold text-[5vw] leading-[8vw] block text-start uppercase font-arimo"
                    style={{ color: fg }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="shrink-0 flex justify-center items-center gap-[5vw] pb-[10vh]">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-instrument-serif text-[4.5vw] tracking-wide flex items-center gap-[1.5vw]"
                  style={{ color: fgDim }}
                >
                  {link.label}
                  {link.label === "GitHub" ? (
                    <ExternalLink size="3vw" />
                  ) : (
                    <ExternalLink size="3vw" />
                  )}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default MobileNavbar;
