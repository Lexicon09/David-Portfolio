"use client";

import { motion } from "motion/react";
import { useShouldReduceMotion } from "@animate-ui/react/utils/motion";
import { ODLogo } from "@/components/ODLogo";
import {
  FAST_OUT_EASE,
  useChoreography,
} from "@/components/ChoreographyContext";
import { site } from "@/content/site";

export function SplashScreen() {
  const { stage, progress, hasMorphed, skip } = useChoreography();
  const reduceMotion = useShouldReduceMotion();

  if (stage === "done") return null;

  const textsVisible = stage === "splash";
  const splashMediaSrc = site.portraitSrc ?? site.heroVideo.poster;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading ${site.name}`}
      className="pointer-events-none fixed inset-0 z-30 flex flex-col justify-between overflow-hidden pb-6 text-ink sm:pb-8"
    >
      {/* Full-screen #0a0a0a backdrop — fades out as shared elements morph to Hero/Header */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 1 }}
        animate={{ opacity: hasMorphed ? 0 : 1 }}
        transition={{ duration: 0.65, ease: FAST_OUT_EASE }}
        className="pointer-events-none absolute inset-0 bg-[#0a0a0a]"
      />

      {/* Top: Matches Header's exact h-16 row so ODLogo glides horizontally on the same line */}
      <div className="relative z-20 mx-auto grid h-16 w-full max-w-6xl grid-cols-[1fr_auto_1fr] items-center px-5 sm:px-6">
        <span aria-hidden="true" />
        <div className="flex justify-center">
          {!hasMorphed ? (
            <motion.div
              layoutId="brand-logo"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                opacity: { duration: 0.55, delay: 0.25, ease: FAST_OUT_EASE },
                layout: { duration: 0.9, ease: FAST_OUT_EASE },
              }}
              className="inline-flex items-center text-ink"
            >
              <ODLogo className="size-8 shrink-0" />
            </motion.div>
          ) : (
            <div className="size-8" aria-hidden="true" />
          )}
        </div>

        <div className="flex justify-end">
          <motion.button
            type="button"
            onClick={skip}
            initial={{ opacity: 1 }}
            animate={{ opacity: textsVisible ? 1 : 0 }}
            transition={{ duration: 0.25, ease: FAST_OUT_EASE }}
            className={`inline-flex min-h-9 items-center justify-end font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
              textsVisible ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            Skip
          </motion.button>
        </div>
      </div>

      {/* Center: Flanking Name + Centered Preview Card */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center gap-5 px-5 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-8 sm:px-6 md:gap-12">
        {/* Left: Ogunsami + Founder of SALIN */}
        <div className="flex flex-col items-center text-center sm:items-end sm:text-right">
          <motion.span
            initial={reduceMotion ? { opacity: 0 } : { x: -16, opacity: 0 }}
            animate={
              textsVisible
                ? { x: 0, opacity: 1 }
                : reduceMotion
                  ? { opacity: 0 }
                  : { x: -12, opacity: 0 }
            }
            transition={{
              duration: textsVisible ? 0.55 : 0.3,
              delay: textsVisible ? 0.8 : 0,
              ease: FAST_OUT_EASE,
            }}
            className="font-sans text-2xl font-bold tracking-[0.06em] text-ink uppercase sm:text-3xl md:text-4xl"
          >
            Ogunsami
          </motion.span>
          <motion.span
            initial={reduceMotion ? { opacity: 0 } : { y: 12, opacity: 0 }}
            animate={
              textsVisible
                ? { y: 0, opacity: 1 }
                : reduceMotion
                  ? { opacity: 0 }
                  : { y: 6, opacity: 0 }
            }
            transition={{
              duration: textsVisible ? 0.55 : 0.28,
              delay: textsVisible ? 1.05 : 0,
              ease: FAST_OUT_EASE,
            }}
            className="mt-1 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted sm:text-[0.68rem]"
          >
            {site.salinLine}
          </motion.span>
        </div>

        {/* Center Card: opens smoothly from a tiny center aperture (clip-path) before flanking text & zoom */}
        {!hasMorphed ? (
          <motion.div
            layoutId="hero-card"
            initial={
              reduceMotion
                ? { opacity: 0 }
                : { clipPath: "inset(46% 46% 46% 46%)", opacity: 0.4 }
            }
            animate={
              reduceMotion
                ? { opacity: 1 }
                : { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }
            }
            transition={{
              opacity: { duration: 0.35, ease: FAST_OUT_EASE },
              clipPath: { duration: 0.85, ease: FAST_OUT_EASE },
              layout: { duration: 0.9, ease: FAST_OUT_EASE },
            }}
            className="relative aspect-[10/11] w-36 overflow-hidden border border-line-strong bg-surface shadow-2xl sm:w-44 md:w-52"
          >
            {splashMediaSrc ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={splashMediaSrc}
                alt=""
                className="h-full w-full object-cover"
                fetchPriority="high"
              />
            ) : null}
          </motion.div>
        ) : (
          <div
            className="aspect-[10/11] w-36 opacity-0 sm:w-44 md:w-52"
            aria-hidden="true"
          />
        )}

        {/* Right: Sales & Investment + David */}
        <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
          <motion.span
            initial={reduceMotion ? { opacity: 0 } : { y: -12, opacity: 0 }}
            animate={
              textsVisible
                ? { y: 0, opacity: 1 }
                : reduceMotion
                  ? { opacity: 0 }
                  : { y: -6, opacity: 0 }
            }
            transition={{
              duration: textsVisible ? 0.55 : 0.28,
              delay: textsVisible ? 1.05 : 0,
              ease: FAST_OUT_EASE,
            }}
            className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted sm:text-[0.68rem]"
          >
            Sales &amp; Investment
          </motion.span>
          <motion.span
            initial={reduceMotion ? { opacity: 0 } : { x: 16, opacity: 0 }}
            animate={
              textsVisible
                ? { x: 0, opacity: 1 }
                : reduceMotion
                  ? { opacity: 0 }
                  : { x: 12, opacity: 0 }
            }
            transition={{
              duration: textsVisible ? 0.55 : 0.3,
              delay: textsVisible ? 0.8 : 0,
              ease: FAST_OUT_EASE,
            }}
            className="mt-1 font-sans text-2xl font-bold tracking-[0.06em] text-ink uppercase sm:text-3xl md:text-4xl"
          >
            David
          </motion.span>
        </div>
      </div>

      {/* Bottom Center: Percentage counter (0% -> 100%), fades out cleanly */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: textsVisible ? 1 : 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.28, ease: FAST_OUT_EASE }}
        className="relative z-10 flex justify-center"
      >
        <span className="font-mono text-xs tabular-nums tracking-[0.22em] text-muted">
          {progress}%
        </span>
      </motion.div>
    </div>
  );
}
