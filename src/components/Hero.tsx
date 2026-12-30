"use client";

import { useEffect, useRef } from "react";
import { ButtonLink, useCardLanded, useSplashDone } from "@/components/ui";
import { site } from "@/content/site";

function HeroVisual() {
  const cardLanded = useCardLanded();
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (cardLanded && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [cardLanded]);

  return (
    <div
      className={`w-full border bg-surface transition-colors duration-500 ${
        cardLanded ? "border-line" : "border-transparent bg-transparent"
      }`}
    >
      <div
        id="hero-video-media"
        className={`relative aspect-[10/11] w-full overflow-hidden ${
          cardLanded ? "opacity-100" : "opacity-0"
        }`}
      >
        {site.portraitSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={site.portraitSrc}
            alt={`Portrait of ${site.name}`}
            className="h-full w-full object-cover"
            fetchPriority="high"
          />
        ) : site.heroVideo.src ? (
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            src={site.heroVideo.src}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
        ) : null}
      </div>
      <div
        className={`border-t border-line bg-canvas px-4 py-3 font-mono text-[0.6rem] uppercase tracking-[0.16em] whitespace-nowrap text-ink/85 transition-all duration-600 delay-150 ease-[cubic-bezier(0.16,1,0.3,1)] sm:text-[0.68rem] ${
          cardLanded ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
      >
        {site.name} <span className="mx-1.5 text-muted">·</span>{" "}
        <span className="text-muted">{site.salinLine}</span>
      </div>
    </div>
  );
}

export function Hero() {
  const cardLanded = useCardLanded();
  const splashDone = useSplashDone();

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-line bg-canvas"
    >
      <div
        aria-hidden="true"
        className="bg-bw-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]"
      />

      <div className="relative mx-auto grid max-w-6xl gap-8 px-5 pt-6 pb-10 sm:px-6 sm:pt-8 sm:pb-12 lg:grid-cols-[1.15fr_0.9fr] lg:items-center lg:gap-14 lg:pt-6 lg:pb-10">
        {/* Left: Staggered Headline → Subhead → CTAs */}
        <div className="order-2 flex max-w-lg flex-col items-start lg:order-1">
          <h1
            className={`font-sans text-[clamp(1.9rem,1.1rem+2.6vw,3rem)] leading-[1.08] font-bold tracking-tight text-ink transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
              cardLanded
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >
            {site.headline}
          </h1>

          <p
            className={`mt-4 max-w-md text-sm leading-relaxed text-ink/75 transition-all duration-700 delay-150 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none sm:mt-5 sm:text-base ${
              cardLanded
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >
            {site.subhead}
          </p>

          <div
            className={`mt-6 flex w-full flex-col gap-3 transition-opacity duration-300 sm:mt-7 sm:w-auto sm:flex-row ${
              splashDone ? "opacity-100" : "opacity-0"
            }`}
          >
            <ButtonLink href={site.ctas.bookCall.href} arrow="top-right">
              {site.ctas.bookCall.label}
            </ButtonLink>
            <ButtonLink
              href={site.ctas.caseStudies.href}
              variant="secondary"
              arrow="down"
            >
              {site.ctas.caseStudies.label}
            </ButtonLink>
          </div>
        </div>

        {/* Right: Video + Attached Caption Bar */}
        <div className="order-1 mx-auto w-full max-w-[340px] sm:max-w-[390px] lg:order-2 lg:ml-auto lg:mr-0 lg:max-w-[430px]">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
