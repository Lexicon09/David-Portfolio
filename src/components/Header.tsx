"use client";

import { useEffect, useState } from "react";
import { ODLogo } from "@/components/ODLogo";
import { useSplashDone } from "@/components/ui";
import { site } from "@/content/site";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const splashDone = useSplashDone();

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[auto_1fr_auto] items-center gap-4 px-5 sm:px-6">
        <a
          href="#top"
          className="flex min-h-11 items-center gap-3 text-ink"
          aria-label={`${site.name} — back to top`}
        >
          <span
            id="header-logo"
            className={`inline-flex shrink-0 ${
              splashDone ? "opacity-100" : "opacity-0"
            }`}
          >
            <ODLogo className="size-8 shrink-0" />
          </span>
          <span
            className={`hidden font-mono text-[0.7rem] font-medium uppercase tracking-[0.2em] text-ink/80 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:inline ${
              splashDone
                ? "translate-x-0 opacity-100"
                : "-translate-x-3 opacity-0"
            }`}
          >
            {site.name}
          </span>
        </a>

        <nav
          aria-label="Primary"
          className={`hidden items-center justify-center gap-8 transition-all duration-500 delay-75 ease-[cubic-bezier(0.16,1,0.3,1)] md:flex ${
            splashDone ? "translate-y-0 opacity-100" : "-translate-y-1.5 opacity-0"
          }`}
        >
          {site.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative inline-flex min-h-11 items-center font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-2.5 h-px origin-left scale-x-0 bg-ink transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        <div className="col-start-3 flex items-center justify-end gap-2.5">
          <a
            href={site.ctas.bookCall.href}
            className="group relative inline-flex h-9 items-center justify-center overflow-hidden rounded-none border-0 px-3.5 text-xs font-medium text-canvas active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:px-5"
          >
            <span
              aria-hidden="true"
              className={`absolute inset-0 origin-left bg-ink transition-[transform,background-color] duration-[420ms] delay-150 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-neutral-200 motion-reduce:transition-none ${
                splashDone ? "scale-x-100" : "scale-x-0"
              }`}
            />
            <span
              className={`relative z-10 inline-flex items-center gap-1.5 overflow-hidden transition-[opacity,transform] duration-300 delay-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                splashDone
                  ? "translate-y-0 opacity-100"
                  : "translate-y-2 opacity-0"
              }`}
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
            </span>
          </a>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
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
          </button>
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
