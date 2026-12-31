"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useShouldReduceMotion } from "@animate-ui/react/utils/motion";
import { showcaseSlides } from "@/content/site";

const FAST_OUT_EASE = [0.22, 1, 0.36, 1] as const;
const AUTO_ADVANCE_MS = 7000;

export function EditorialShowcase() {
  const slides = showcaseSlides;
  const total = slides.length;
  const reduceMotion = useShouldReduceMotion();

  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isFocusedWithin, setIsFocusedWithin] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  const sectionRef = useRef<HTMLElement | null>(null);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);
  const hasInteractedRef = useRef(false);

  const goTo = useCallback(
    (target: number, explicitDir?: number) => {
      if (total === 0) return;
      const next = (target + total) % total;
      if (next === current) return;

      hasInteractedRef.current = true;
      const dir =
        explicitDir ??
        (next > current ? 1 : -1);
      setDirection(dir);
      setCurrent(next);
      setAnnouncement(`Slide ${next + 1} of ${total}`);
    },
    [current, total]
  );

  const goPrev = useCallback(() => {
    goTo(current - 1, -1);
  }, [current, goTo]);

  const goNext = useCallback(() => {
    goTo(current + 1, 1);
  }, [current, goTo]);

  // Slow auto-advance that pauses on hover, focus, manual pause, or reduced motion
  useEffect(() => {
    if (isPaused || isHovering || isFocusedWithin || reduceMotion || total <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % total);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, isHovering, isFocusedWithin, reduceMotion, total, current]);

  // Keyboard Left/Right navigation when section is in view and no input is focused
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      if (e.altKey || e.ctrlKey || e.metaKey) return;

      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable]")) return;

      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.bottom < 100 || rect.top > window.innerHeight - 100) return;

      if (e.key === "ArrowRight") {
        goNext();
      } else {
        goPrev();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrev]);

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
  }

  function handlePointerUp(e: React.PointerEvent<HTMLDivElement>) {
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    if (!start) return;

    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      if (dx < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  }

  function handlePointerCancel() {
    pointerStartRef.current = null;
  }

  const activeSlide = slides[current];
  if (!activeSlide) return null;

  const progressScale = (current + 1) / total;

  return (
    <section
      ref={sectionRef}
      id="showcase"
      aria-roledescription="carousel"
      aria-label="Editorial showcase"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onFocusCapture={() => setIsFocusedWithin(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsFocusedWithin(false);
        }
      }}
      className="border-b border-line bg-[#0a0a0a]"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto w-full max-w-[520px]">
          {/* Framed Slide Stage — clean image only, no overlaid text or gradients */}
          <div
            className="relative aspect-[5/8] w-full touch-pan-y select-none overflow-hidden border border-line bg-[#0a0a0a]"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
          >
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={activeSlide.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${current + 1} of ${total}`}
                custom={direction}
                initial={
                  reduceMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        x: direction * 28,
                        scale: 1.03,
                      }
                }
                animate={{
                  opacity: 1,
                  x: 0,
                  scale: 1,
                }}
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        x: direction * -28,
                      }
                }
                transition={{
                  duration: reduceMotion ? 0.15 : 0.6,
                  ease: FAST_OUT_EASE,
                }}
                className="absolute inset-0 will-change-transform"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeSlide.image}
                  alt={activeSlide.alt}
                  draggable={false}
                  loading={current === 0 ? "eager" : "lazy"}
                  className="h-full w-full object-contain"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Minimal Navigation Bar */}
          <div className="mt-5">
            {/* Thin animated progress bar */}
            <div
              className="h-[2px] w-full overflow-hidden bg-white/15"
              aria-hidden="true"
            >
              <motion.span
                className="block h-full w-full origin-left bg-white"
                initial={false}
                animate={{ scaleX: progressScale }}
                transition={{
                  duration: reduceMotion ? 0 : 0.5,
                  ease: FAST_OUT_EASE,
                }}
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              {/* Left: Counter + clickable index numbers */}
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs tracking-[0.16em] text-ink">
                  {activeSlide.label}
                </span>

                <nav
                  aria-label="Choose a slide"
                  className="flex items-center gap-0.5"
                >
                  {slides.map((slide, idx) => {
                    const isActive = idx === current;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => goTo(idx)}
                        aria-label={`Go to slide ${idx + 1}`}
                        aria-current={isActive ? "true" : undefined}
                        className={`inline-flex min-h-11 min-w-10 touch-manipulation items-center justify-center font-mono text-xs tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:min-w-11 ${
                          isActive
                            ? "border-b-2 border-white text-white"
                            : "text-white/45 hover:text-white/85"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Right: Pause/Play + Previous / Next */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
                  className="inline-flex h-11 touch-manipulation items-center justify-center border border-line px-3 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-white/75 transition-colors hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {isPaused ? "Play" : "Pause"}
                </button>

                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous slide"
                  className="inline-flex size-11 touch-manipulation items-center justify-center border border-line font-mono text-base text-white transition-colors hover:border-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  &larr;
                </button>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next slide"
                  className="inline-flex size-11 touch-manipulation items-center justify-center border border-line font-mono text-base text-white transition-colors hover:border-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  &rarr;
                </button>
              </div>
            </div>
          </div>

          <p className="sr-only" role="status" aria-live="polite">
            {announcement}
          </p>
        </div>
      </div>
    </section>
  );
}
