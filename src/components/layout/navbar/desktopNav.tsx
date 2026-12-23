"use client";

import Github from "@/_assets/svg/github";
import Motion from "@/components/ui/motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { LINKS } from "./links";

const ITEM =
  "transition-opacity duration-150 hover:opacity-100 focus-visible:opacity-100 outline-none leading-relaxed tracking-[0.03em]";

function DesktopNav() {
  const pathname = usePathname();
  // A project's own page still counts as being in projects.
  const active = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
  return (
    <Motion
      aria-label="navbar"
      className="fixed inset-x-0 top-0 z-30 flex items-center justify-center gap-9 pt-8 max-lg:hidden font-instrument-serif text-2xl lowercase transition-colors duration-200 [view-transition-name:site-nav] bg-background"
    >
      {LINKS.map(({ label, href }) => (
        <Link
          key={href}
          href={href}
          aria-current={active(href) ? "page" : undefined}
          className={`${ITEM} ${active(href) ? "opacity-100" : "opacity-50"}`}
        >
          {label}
        </Link>
      ))}
      <span className="flex">
        <Link
          href="https://github.com/kushalktamang"
          target="_blank"
          className=" opacity-70 hover:opacity-100 focus-visible:opacity-100 font-arimo text-xl"
        >
          <Github size={20} />
        </Link>
      </span>
    </Motion>
  );
}

export default DesktopNav;
