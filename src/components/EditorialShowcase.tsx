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

  // Slow auto-advance that pauses on hover, focus, or reduced motion
  useEffect(() => {
    if (isHovering || isFocusedWithin || reduceMotion || total <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % total);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [isHovering, isFocusedWithin, reduceMotion, total, current]);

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
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto w-full max-w-[540px]">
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
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Carousel Controls Bar */}
          <div className="flex items-center justify-between gap-4 border border-t-0 border-line bg-surface/70 px-4 py-3 sm:px-6">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="inline-flex size-9 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-none border-0 bg-transparent text-ink transition-[background-color,color,transform] duration-150 active:scale-95 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-ink [@media(hover:hover)_and_(pointer:fine)]:hover:text-canvas"
            >
              <span aria-hidden="true">←</span>
            </button>

            <div
              className="flex flex-wrap items-center justify-center gap-1.5"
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
                    className={`size-2.5 transition-colors ${
                      active ? "bg-ink" : "bg-line-strong hover:bg-muted"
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
      </div>
    </section>
  );
}
