"use client";

import { useRef, useState } from "react";
import { motion } from "motion/react";
import { useShouldReduceMotion } from "@animate-ui/react/utils/motion";
import { ScrollReveal, SectionHeading } from "@/components/ui";
import { media } from "@/content/site";

const FAST_OUT_EASE = [0.22, 1, 0.36, 1] as const;

export function CuratedMedia() {
  const items = media.items;
  const total = items.length;
  const [current, setCurrent] = useState(0);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [failedId, setFailedId] = useState<string | null>(null);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);
  const reduceMotion = useShouldReduceMotion();

  const item = items[current];
  const isPlaying = playingId === item.id;
  const isFailed = failedId === item.id;

  function goTo(index: number) {
    const next = (index + total) % total;
    setCurrent(next);
    setPlayingId(null);
    setFailedId(null);
  }

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (isPlaying) return;
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
  }

  function handlePointerUp(e: React.PointerEvent<HTMLDivElement>) {
    if (isPlaying) return;
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    if (!start) return;

    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      if (dx < 0) {
        goTo(current + 1);
      } else {
        goTo(current - 1);
      }
    }
  }

  return (
    <section
      id="media"
      className="overflow-x-clip border-b border-line bg-surface/60"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-24">
        <SectionHeading eyebrow={media.eyebrow} title={media.title} />

        <ScrollReveal>
          <p className="-mt-6 mb-10 max-w-xl text-base text-muted sm:mb-12">
            {media.subtitle}
          </p>
        </ScrollReveal>

        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.08, ease: FAST_OUT_EASE }}
          className="relative"
        >
          {/* Centered 16:9 landscape card */}
          <div className="flex justify-center">
            <article
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              onPointerCancel={() => {
                pointerStartRef.current = null;
              }}
              className="w-full max-w-[760px] overflow-hidden border border-line-strong bg-canvas shadow-2xl touch-pan-y"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-black">
                {isPlaying && item.videoSrc && !isFailed ? (
                  <video
                    key={item.id}
                    className="h-full w-full bg-black object-contain"
                    src={item.videoSrc}
                    poster={item.thumbnailSrc ?? undefined}
                    preload="none"
                    controls
                    autoPlay
                    playsInline
                    onError={() => setFailedId(item.id)}
                  />
                ) : isPlaying && (!item.videoSrc || isFailed) ? (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center text-ink">
                    <p className="text-sm font-medium text-ink">
                      {isFailed
                        ? "Video couldn't load — try again."
                        : "Video placeholder ready — clip will play here."}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setFailedId(null);
                        setPlayingId(null);
                      }}
                      className="h-9 border border-line-strong bg-surface px-4 font-mono text-xs uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-canvas"
                    >
                      Close
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setPlayingId(item.id)}
                    aria-label={`Play video ${item.number}: ${item.title}`}
                    className="group relative flex h-full w-full cursor-pointer items-center justify-center overflow-hidden bg-black text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink"
                  >
                    {item.thumbnailSrc ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.thumbnailSrc}
                        alt={item.title}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover opacity-85 transition duration-300 group-hover:scale-[1.02] group-hover:opacity-95"
                      />
                    ) : null}

                    {/* Bottom-to-top dark gradient scrim for crisp text legibility */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/25"
                    />

                    {/* Top metadata badges */}
                    <span className="absolute top-3.5 left-3.5 z-10 border border-white/20 bg-black/75 px-2.5 py-1 font-mono text-xs uppercase tracking-[0.16em] text-ink backdrop-blur-xs sm:top-4 sm:left-4">
                      Episode {item.number}
                    </span>
                    <span className="absolute top-3.5 right-3.5 z-10 border border-white/15 bg-black/75 px-2.5 py-1 font-mono text-xs tabular-nums tracking-[0.1em] text-ink/90 backdrop-blur-xs sm:top-4 sm:right-4">
                      {item.duration}
                    </span>

                    {/* Centered Play Trigger */}
                    <span className="relative z-10 flex size-14 items-center justify-center border border-white/25 bg-ink/95 text-canvas shadow-lg transition duration-200 group-hover:scale-105 group-hover:bg-white sm:size-16">
                      <svg
                        viewBox="0 0 24 24"
                        className="ml-0.5 size-6 fill-current"
                        aria-hidden="true"
                      >
                        <path d="M8 5.5v13l10-6.5-10-6.5z" />
                      </svg>
                    </span>

                    {/* Bottom-overlaid Title & Description */}
                    <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-6">
                      <h3 className="font-sans text-base leading-snug font-semibold text-ink sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 max-w-2xl text-xs leading-relaxed text-ink/85 sm:text-sm">
                        {item.description}
                      </p>
                    </div>
                  </button>
                )}
              </div>

              {/* Carousel Controls Bar */}
              <div className="flex items-center justify-between gap-4 border-t border-line bg-surface/80 px-4 py-3 sm:px-6">
                <button
                  type="button"
                  onClick={() => goTo(current - 1)}
                  aria-label="Previous episode"
                  className="inline-flex size-9 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-none border-0 bg-transparent text-ink transition-[background-color,color,transform] duration-150 active:scale-95 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-ink [@media(hover:hover)_and_(pointer:fine)]:hover:text-canvas"
                >
                  <span aria-hidden="true">←</span>
                </button>

                <div
                  className="flex flex-wrap items-center justify-center gap-2"
                  role="tablist"
                  aria-label="Select video episode"
                >
                  {items.map((ep, idx) => {
                    const active = idx === current;
                    return (
                      <button
                        key={ep.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        aria-label={`Episode ${ep.number}: ${ep.title}`}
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
                  onClick={() => goTo(current + 1)}
                  aria-label="Next episode"
                  className="inline-flex size-9 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-none border-0 bg-transparent text-ink transition-[background-color,color,transform] duration-150 active:scale-95 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-ink [@media(hover:hover)_and_(pointer:fine)]:hover:text-canvas"
                >
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
