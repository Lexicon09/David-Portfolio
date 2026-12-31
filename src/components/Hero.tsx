"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { useShouldReduceMotion } from "@animate-ui/react/utils/motion";
import {
  FAST_OUT_EASE,
  useChoreography,
} from "@/components/ChoreographyContext";
import { site } from "@/content/site";

const HEADLINE_LINES = [
  "Scale predictable",
  "revenue and",
  "connect with aligned",
  "Web3 capital.",
] as const;

function HeroVisual() {
  const { hasMorphed, copyVisible } = useChoreography();
  const reduceMotion = useShouldReduceMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    if (hasMorphed && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [hasMorphed]);

  return (
    <div
      className={`relative z-35 w-full border transition-colors duration-500 ${
        copyVisible ? "border-line bg-surface" : "border-transparent bg-transparent"
      }`}
    >
      <div className="relative aspect-[10/11] w-full">
        {hasMorphed ? (
          <motion.div
            layoutId="hero-card"
            transition={{
              layout: { duration: 0.9, ease: FAST_OUT_EASE },
            }}
            className="relative h-full w-full overflow-hidden bg-surface"
          >
            <motion.div
              className="relative h-full w-full"
              initial={false}
              animate={
                reduceMotion ? { scale: 1 } : { scale: [1, 1.045, 1] }
              }
              transition={{
                duration: 0.9,
                times: [0, 0.5, 1],
                ease: FAST_OUT_EASE,
              }}
            >
              {site.portraitSrc ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={site.portraitSrc}
                  alt={`Portrait of ${site.name}`}
                  className="h-full w-full object-cover"
                  fetchPriority="high"
                />
              ) : (
                <>
                  {/* Fast-loading WebP first frame while video buffers */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={site.heroVideo.poster}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover"
                    fetchPriority="high"
                  />
                  {site.heroVideo.src ? (
                    <video
                      ref={videoRef}
                      className={`relative h-full w-full object-cover transition-opacity duration-300 ${
                        videoReady ? "opacity-100" : "opacity-0"
                      }`}
                      src={site.heroVideo.src}
                      poster={site.heroVideo.poster}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      onCanPlay={() => setVideoReady(true)}
                      onLoadedData={() => setVideoReady(true)}
                      aria-hidden="true"
                    />
                  ) : null}
                </>
              )}
            </motion.div>
          </motion.div>
        ) : (
          <div className="h-full w-full opacity-0" aria-hidden="true" />
        )}
      </div>

      {/* Caption bar: crisp upward wipe once the card lands */}
      <motion.div
        initial={
          reduceMotion
            ? { opacity: 0 }
            : { clipPath: "inset(100% 0 0 0)", y: 10, opacity: 0 }
        }
        animate={
          copyVisible
            ? reduceMotion
              ? { opacity: 1 }
              : { clipPath: "inset(0% 0 0 0)", y: 0, opacity: 1 }
            : reduceMotion
              ? { opacity: 0 }
              : { clipPath: "inset(100% 0 0 0)", y: 10, opacity: 0 }
        }
        transition={{ duration: 0.55, ease: FAST_OUT_EASE }}
        className="border-t border-line bg-canvas px-4 py-3 font-mono text-[0.6rem] uppercase tracking-[0.16em] whitespace-nowrap text-ink/85 sm:text-[0.68rem]"
      >
        {site.name} <span className="mx-1.5 text-muted">·</span>{" "}
        <span className="text-muted">{site.salinLine}</span>
      </motion.div>
    </div>
  );
}

function HeroActionLink({
  href,
  label,
  arrow,
  arrowDown = false,
  variant,
  delay = 0,
  visible,
  reduceMotion,
}: {
  href: string;
  label: string;
  arrow: "↗";
  arrowDown?: boolean;
  variant: "primary" | "secondary";
  delay?: number;
  visible: boolean;
  reduceMotion: boolean;
}) {
  const isPrimary = variant === "primary";
  const arrowClass = arrowDown ? "inline-block rotate-[135deg]" : undefined;

  return (
    <motion.a
      href={href}
      whileTap={reduceMotion ? undefined : { transform: "scale(0.97)" }}
      className={`group relative inline-flex h-10 items-center justify-center overflow-hidden rounded-none px-5 text-xs font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
        isPrimary ? "text-canvas" : "text-ink hover:text-canvas"
      } ${visible ? "pointer-events-auto" : "pointer-events-none"}`}
    >
      {/* Left-to-right background wipe in place */}
      <motion.span
        aria-hidden="true"
        initial={reduceMotion ? { opacity: 0 } : { scaleX: 0 }}
        animate={
          visible
            ? reduceMotion
              ? { opacity: 1 }
              : { scaleX: 1 }
            : reduceMotion
              ? { opacity: 0 }
              : { scaleX: 0 }
        }
        transition={{ duration: 0.55, delay: visible ? delay : 0, ease: FAST_OUT_EASE }}
        style={{ transformOrigin: "left" }}
        className={`absolute inset-0 transition-colors duration-200 ${
          isPrimary
            ? "bg-ink group-hover:bg-neutral-200"
            : "border border-line bg-surface group-hover:bg-ink"
        }`}
      />
      <motion.span
        initial={reduceMotion ? { opacity: 0 } : { y: 6, opacity: 0 }}
        animate={
          visible
            ? { y: 0, opacity: 1 }
            : reduceMotion
              ? { opacity: 0 }
              : { y: 6, opacity: 0 }
        }
        transition={{
          duration: 0.35,
          delay: visible ? delay + 0.26 : 0,
          ease: FAST_OUT_EASE,
        }}
        className="relative z-10 inline-flex items-center gap-1.5 overflow-hidden"
      >
        <span className="inline-flex items-center gap-1.5 transition-transform duration-300 ease-out group-hover:-translate-y-full">
          {label}
          <span aria-hidden="true" className={arrowClass}>
            {arrow}
          </span>
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 inline-flex translate-y-full items-center gap-1.5 transition-transform duration-300 ease-out group-hover:translate-y-0"
        >
          {label}
          <span className={arrowClass}>{arrow}</span>
        </span>
      </motion.span>
    </motion.a>
  );
}

export function Hero() {
  const { copyVisible, buttonsVisible } = useChoreography();
  const reduceMotion = useShouldReduceMotion();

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
        {/* Left: Line-masked Headline -> Supporting Paragraph -> Buttons Last */}
        <div className="order-2 flex max-w-lg flex-col items-start lg:order-1">
          <h1 className="font-sans text-[clamp(1.9rem,1.1rem+2.6vw,3rem)] leading-[1.08] font-bold tracking-tight text-ink">
            {HEADLINE_LINES.map((line, index) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={reduceMotion ? { opacity: 0 } : { y: "100%" }}
                  animate={
                    copyVisible
                      ? reduceMotion
                        ? { opacity: 1 }
                        : { y: "0%" }
                      : reduceMotion
                        ? { opacity: 0 }
                        : { y: "100%" }
                  }
                  transition={{
                    duration: 0.75,
                    delay: copyVisible ? index * 0.1 : 0,
                    ease: FAST_OUT_EASE,
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={reduceMotion ? { opacity: 0 } : { y: 20, opacity: 0 }}
            animate={
              copyVisible
                ? { y: 0, opacity: 1 }
                : reduceMotion
                  ? { opacity: 0 }
                  : { y: 20, opacity: 0 }
            }
            transition={{
              duration: 0.7,
              delay: copyVisible ? 0.18 : 0,
              ease: FAST_OUT_EASE,
            }}
            className="mt-4 max-w-md text-sm leading-relaxed text-ink/75 sm:mt-5 sm:text-base"
          >
            {site.subhead}
          </motion.p>

          <div className="mt-6 flex w-full flex-col gap-3 sm:mt-7 sm:w-auto sm:flex-row">
            <HeroActionLink
              href={site.ctas.bookCall.href}
              label={site.ctas.bookCall.label}
              arrow="↗"
              variant="primary"
              delay={0}
              visible={buttonsVisible}
              reduceMotion={reduceMotion}
            />
            <HeroActionLink
              href={site.ctas.caseStudies.href}
              label={site.ctas.caseStudies.label}
              arrow="↗"
              arrowDown
              variant="secondary"
              delay={0.1}
              visible={buttonsVisible}
              reduceMotion={reduceMotion}
            />
          </div>
        </div>

        {/* Right: Portrait/Video Card + Attached Caption Bar */}
        <div className="order-1 mx-auto w-full max-w-[340px] sm:max-w-[390px] lg:order-2 lg:ml-auto lg:mr-0 lg:max-w-[430px]">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
