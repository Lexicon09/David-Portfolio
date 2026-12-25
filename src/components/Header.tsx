import { ODLogo } from "@/components/ODLogo";
import { site } from "@/content/site";

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line/70 bg-ink">
      <div className="mx-auto grid h-14 max-w-6xl grid-cols-[auto_1fr_auto] items-center gap-4 px-5 sm:h-16 sm:px-6">
        <a
          href="#top"
          className="flex min-h-11 items-center text-gold"
          aria-label={`${site.name} — back to top`}
        >
          <ODLogo className="size-9 shrink-0" />
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center justify-center gap-7 md:flex"
        >
          {site.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 items-center text-xs font-medium uppercase tracking-[0.18em] text-muted transition-colors hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="col-start-3 flex justify-end">
          <a
            href={site.ctas.bookCall.href}
            className="inline-flex min-h-11 items-center rounded-full border border-gold/60 px-4 text-sm font-semibold text-gold-soft transition-colors hover:bg-gold hover:text-ink"
          >
            {site.ctas.bookCall.label}
          </a>
        </div>
      </div>
    </header>
  );
}
