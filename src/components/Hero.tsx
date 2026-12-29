import { ButtonLink } from "@/components/ui";
import { site } from "@/content/site";

export function Hero() {
  const roleTrack = site.heroRoles.join("   ·   ");

  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-4 pt-3 pb-8 sm:px-6 sm:pt-4 sm:pb-10"
    >
      {/* Large hero video/visual card (separate from click-to-play curated videos) */}
      <div className="relative flex min-h-[calc(100dvh-5.5rem)] flex-col items-center justify-between overflow-hidden rounded-2xl border border-line bg-panel px-5 py-8 text-center sm:min-h-[540px] sm:px-8 sm:py-10">
        {/* Background video layer (renders muted looping video once a src is provided) */}
        {site.heroVideo.src ? (
          <video
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
            src={site.heroVideo.src}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
          />
        ) : (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(201,169,97,0.16),transparent_60%),linear-gradient(180deg,rgba(20,20,22,0.4)_0%,rgba(11,11,12,0.92)_100%)]"
          />
        )}

        {/* Subtle dark vignette for crisp text contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-ink/45"
        />

        {/* Top bar inside the card */}
        <div className="relative z-10 flex w-full items-center justify-end">
          <span className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-muted">
            {site.salinLine}
          </span>
        </div>

        {/* Centerpiece: large name, right-to-left rotating roles, and CTAs */}
        <div className="relative z-10 my-auto flex w-full max-w-3xl flex-col items-center py-6">
          <h1 className="font-serif text-[clamp(2.5rem,1.4rem+5vw,5rem)] font-normal leading-[1.02] tracking-tight text-paper">
            {site.name}
          </h1>

          {/* Rotating right-to-left role ticker */}
          <div
            aria-label={site.heroRoles.join(", ")}
            className="mt-4 w-full max-w-md overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
          >
            <div className="animate-marquee-rtl flex w-max whitespace-nowrap text-xs font-medium uppercase tracking-[0.28em] text-paper/85 sm:text-sm">
              <span className="pr-8">{roleTrack}   ·</span>
              <span aria-hidden="true" className="pr-8">
                {roleTrack}   ·
              </span>
            </div>
          </div>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            {site.subhead}
          </p>

          <div className="mt-7 flex w-full max-w-sm flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row">
            <ButtonLink href={site.ctas.bookCall.href}>
              {site.ctas.bookCall.label}
            </ButtonLink>
            <ButtonLink href={site.ctas.caseStudies.href} variant="secondary">
              {site.ctas.caseStudies.label}
            </ButtonLink>
          </div>
        </div>

        {/* Animated up-and-down scroll indicator */}
        <a
          href="#proof"
          aria-label="Scroll to track record"
          className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <span className="flex h-9 w-5.5 items-start justify-center rounded-full border border-paper/60 p-1.5">
            <span className="animate-scroll-dot size-1.5 rounded-full bg-gold-soft" />
          </span>
        </a>
      </div>
    </section>
  );
}
