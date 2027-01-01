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
  const [isHovering, setIsHovering] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const [isFocusedWithin, setIsFocusedWithin] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  const sectionRef = useRef<HTMLElement | null>(null);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);

  const isPaused = isHovering || isTouching || isFocusedWithin;

  const goTo = useCallback(
    (target: number, explicitDir?: number) => {
      if (total === 0) return;
      const next = (target + total) % total;
      if (next === current) return;

      const dir = explicitDir ?? (next > current ? 1 : -1);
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

  // Auto-advance that pauses on hover, touch, focus, or reduced motion
  useEffect(() => {
    if (isPaused || reduceMotion || total <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % total);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, reduceMotion, total, current]);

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
    setIsTouching(true);
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
  }

  function handlePointerUp(e: React.PointerEvent<HTMLDivElement>) {
    setIsTouching(false);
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
    setIsTouching(false);
    pointerStartRef.current = null;
  }

  const activeSlide = slides[current];
  if (!activeSlide) return null;

  const prevIndex = (current - 1 + total) % total;
  const nextIndex = (current + 1) % total;
  const prevSlide = slides[prevIndex];
  const nextSlide = slides[nextIndex];

  return (
    <section
      ref={sectionRef}
      id="showcase"
      aria-roledescription="carousel"
      aria-label="Educational image carousel"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onTouchStart={() => setIsTouching(true)}
      onTouchEnd={() => setIsTouching(false)}
      onFocusCapture={() => setIsFocusedWithin(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsFocusedWithin(false);
        }
      }}
      className="overflow-x-clip border-b border-line bg-[#0a0a0a]"
    >
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
        <div className="relative flex items-center justify-center gap-6 lg:gap-8">
          {/* Previous 9:16 Slide Peek (Desktop) */}
          <button
            type="button"
            onClick={goPrev}
            aria-label={`Previous slide (${prevIndex + 1} of ${total})`}
            className="hidden aspect-[9/16] w-[220px] shrink-0 origin-right scale-[0.88] cursor-pointer overflow-hidden border border-line bg-[#0a0a0a] opacity-40 transition duration-300 hover:scale-[0.92] hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink lg:block"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={prevSlide.image}
              alt=""
              draggable={false}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </button>

          {/* Center 9:16 Portrait Stage */}
          <div className="w-full max-w-[340px] shrink-0 sm:max-w-[360px]">
            <div
              className="relative aspect-[9/16] w-full touch-pan-y select-none overflow-hidden border border-line-strong bg-[#0a0a0a]"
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
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Subtle Auto-Advance Progress Bar */}
            <div
              aria-hidden="true"
              className="h-0.5 w-full overflow-hidden bg-line"
            >
              {!reduceMotion && !isPaused ? (
                <motion.div
                  key={`progress-${current}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: AUTO_ADVANCE_MS / 1000, ease: "linear" }}
                  style={{ transformOrigin: "left" }}
                  className="h-full w-full bg-ink/80"
                />
              ) : (
                <div className="h-full w-full bg-ink/40" />
              )}
            </div>

            {/* Carousel Controls Bar */}
            <div className="flex items-center justify-between gap-4 border border-t-0 border-line bg-surface/75 px-4 py-3 sm:px-6">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous slide"
                className="inline-flex size-9 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-none border-0 bg-transparent text-ink transition-[background-color,color,transform] duration-150 active:scale-95 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-ink [@media(hover:hover)_and_(pointer:fine)]:hover:text-canvas"
              >
                <span aria-hidden="true">←</span>
              </button>

              <div
                className="flex flex-wrap items-center justify-center gap-2"
                role="tablist"
                aria-label="Choose a slide"
              >
                {slides.map((slide, idx) => {
                  const active = idx === current;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Go to slide ${idx + 1}`}
                      onClick={() => goTo(idx)}
                      className={`h-2.5 transition-all ${
                        active
                          ? "w-6 bg-ink"
                          : "w-2.5 bg-line-strong hover:bg-muted"
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next slide"
                className="inline-flex size-9 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-none border-0 bg-transparent text-ink transition-[background-color,color,transform] duration-150 active:scale-95 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-ink [@media(hover:hover)_and_(pointer:fine)]:hover:text-canvas"
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>

            <p className="sr-only" role="status" aria-live="polite">
              {announcement}
            </p>
          </div>

          {/* Next 9:16 Slide Peek (Desktop) */}
          <button
            type="button"
            onClick={goNext}
            aria-label={`Next slide (${nextIndex + 1} of ${total})`}
            className="hidden aspect-[9/16] w-[220px] shrink-0 origin-left scale-[0.88] cursor-pointer overflow-hidden border border-line bg-[#0a0a0a] opacity-40 transition duration-300 hover:scale-[0.92] hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink lg:block"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={nextSlide.image}
              alt=""
              draggable={false}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
