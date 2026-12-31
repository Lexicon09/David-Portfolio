"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useShouldReduceMotion } from "@animate-ui/react/utils/motion";
import { ODLogo } from "@/components/ODLogo";
import {
  FAST_OUT_EASE,
  useChoreography,
} from "@/components/ChoreographyContext";
import { site } from "@/content/site";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { hasMorphed, copyVisible, buttonsVisible } = useChoreography();
  const reduceMotion = useShouldReduceMotion();

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-500 ${
        hasMorphed
          ? "border-b border-line bg-canvas/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[auto_1fr_auto] items-center gap-4 px-5 sm:px-6">
        {/* Top-left: Circular icon glides horizontally from top-center; name reveals after landing */}
        <a
          href="#top"
          className="flex min-h-11 items-center gap-2.5 text-ink"
          aria-label={`${site.name} — back to top`}
        >
          {hasMorphed ? (
            <motion.div
              layoutId="brand-logo"
              transition={{
                layout: { duration: 0.9, ease: FAST_OUT_EASE },
              }}
              className="inline-flex shrink-0"
            >
              <ODLogo className="size-8 shrink-0" />
            </motion.div>
          ) : (
            <span className="inline-flex size-8 shrink-0 opacity-0" aria-hidden="true">
              <ODLogo className="size-8 shrink-0" />
            </span>
          )}
          <motion.span
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -8 }}
            animate={
              copyVisible
                ? { opacity: 1, x: 0 }
                : reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: -8 }
            }
            transition={{ duration: 0.55, ease: FAST_OUT_EASE }}
            className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.2em] whitespace-nowrap text-ink sm:text-[0.7rem]"
          >
            {site.name}
          </motion.span>
        </a>

        {/* Centered nav links: ABOUT -> CONTACT with 0.04s stagger left-to-right */}
        <nav
          aria-label="Primary"
          className="hidden items-center justify-center gap-7 md:flex lg:gap-8"
        >
          {site.navLinks.map((link, index) => (
            <motion.a
              key={link.href}
              href={link.href}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              animate={
                copyVisible
                  ? { opacity: 1, y: 0 }
                  : reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -6 }
              }
              transition={{
                duration: 0.5,
                delay: copyVisible ? index * 0.06 : 0,
                ease: FAST_OUT_EASE,
              }}
              className="group relative inline-flex min-h-11 items-center font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-2.5 h-px origin-left scale-x-0 bg-ink transition-transform duration-200 group-hover:scale-x-100"
              />
            </motion.a>
          ))}
        </nav>

        {/* Top-right: "Book a Call ↗" wipes in right-to-left in place */}
        <div className="col-start-3 flex items-center justify-end gap-2.5">
          <motion.a
            href={site.ctas.bookCall.href}
            whileTap={reduceMotion ? undefined : { transform: "scale(0.97)" }}
            className={`group relative inline-flex h-9 items-center justify-center overflow-hidden rounded-none border-0 px-3.5 text-xs font-medium text-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:px-5 ${
              buttonsVisible ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            <motion.span
              aria-hidden="true"
              initial={reduceMotion ? { opacity: 0 } : { scaleX: 0 }}
              animate={
                buttonsVisible
                  ? reduceMotion
                    ? { opacity: 1 }
                    : { scaleX: 1 }
                  : reduceMotion
                    ? { opacity: 0 }
                    : { scaleX: 0 }
              }
              transition={{ duration: 0.55, ease: FAST_OUT_EASE }}
              style={{ transformOrigin: "right" }}
              className="absolute inset-0 bg-ink transition-colors duration-200 group-hover:bg-neutral-200"
            />
            <motion.span
              initial={reduceMotion ? { opacity: 0 } : { y: 6, opacity: 0 }}
              animate={
                buttonsVisible
                  ? { y: 0, opacity: 1 }
                  : reduceMotion
                    ? { opacity: 0 }
                    : { y: 6, opacity: 0 }
              }
              transition={{
                duration: 0.35,
                delay: buttonsVisible ? 0.26 : 0,
                ease: FAST_OUT_EASE,
              }}
              className="relative z-10 inline-flex items-center gap-1.5 overflow-hidden"
            >
              <span className="inline-flex items-center gap-1.5 transition-transform duration-300 ease-out group-hover:-translate-y-full">
                {site.ctas.bookCall.label}
                <span aria-hidden="true">↗</span>
              </span>
              <span
                aria-hidden="true"
                className="absolute inset-0 inline-flex translate-y-full items-center gap-1.5 transition-transform duration-300 ease-out group-hover:translate-y-0"
              >
                {site.ctas.bookCall.label}
                <span>↗</span>
              </span>
            </motion.span>
          </motion.a>

          <motion.button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
            initial={{ opacity: 0 }}
            animate={{ opacity: copyVisible ? 1 : 0 }}
            transition={{ duration: 0.3, ease: FAST_OUT_EASE }}
            className="inline-flex size-9 items-center justify-center border border-line bg-surface text-ink transition-colors hover:bg-ink hover:text-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink md:hidden"
          >
            {menuOpen ? (
              <svg
                viewBox="0 0 24 24"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </motion.button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-line bg-canvas px-5 py-3 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-line">
            {site.navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-11 items-center justify-between font-mono text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true" className="text-muted/60">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
