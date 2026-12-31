"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useShouldReduceMotion } from "@animate-ui/react/utils/motion";
import { ScrollReveal, SectionHeading } from "@/components/ui";
import { media } from "@/content/site";

const FAST_OUT_EASE = [0.22, 1, 0.36, 1] as const;

export function CuratedMedia() {
  const items = media.items;
  const [current, setCurrent] = useState(0);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [failedId, setFailedId] = useState<string | null>(null);
  const reduceMotion = useShouldReduceMotion();

  const item = items[current];
  const isPlaying = playingId === item.id;
  const isFailed = failedId === item.id;

  function goTo(index: number) {
    const next = (index + items.length) % items.length;
    setCurrent(next);
    setPlayingId(null);
    setFailedId(null);
  }

  return (
    <section id="media" className="border-b border-line bg-surface/60">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-24">
        <SectionHeading
          eyebrow={media.eyebrow}
          title={media.title}
        />

        <ScrollReveal>
          <p className="-mt-6 mb-10 max-w-xl text-base text-muted sm:mb-12">
            {media.subtitle}
          </p>
        </ScrollReveal>

        {/* Active Video Slide */}
        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.08, ease: FAST_OUT_EASE }}
        >
          <article className="overflow-hidden rounded-none border border-line bg-canvas">
          <div className="grid lg:grid-cols-[minmax(0,420px)_1fr]">
            <div className="relative flex w-full items-center justify-center overflow-hidden border-b border-line bg-ink lg:border-r lg:border-b-0">
              <div className="relative aspect-[9/16] max-h-[68svh] w-full max-w-[360px] overflow-hidden bg-ink lg:max-h-[520px] lg:max-w-none">
                {isPlaying && item.videoSrc && !isFailed ? (
                  <video
                    key={item.id}
                    className="h-full w-full object-contain bg-ink"
                    src={item.videoSrc}
                    poster={item.thumbnailSrc ?? undefined}
                    preload="none"
                    controls
                    autoPlay
                    playsInline
                    onError={() => setFailedId(item.id)}
                  />
                ) : isPlaying && (!item.videoSrc || isFailed) ? (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-4 text-center text-canvas">
                    <p className="text-sm font-medium text-canvas">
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
                      className="h-9 rounded-none border-0 bg-white/15 px-4 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-canvas transition-colors hover:bg-white/25"
                    >
                      Close
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setPlayingId(item.id)}
                    aria-label={`Play video ${item.number}: ${item.title}`}
                    className="group relative flex h-full w-full items-center justify-center overflow-hidden bg-ink text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-canvas"
                  >
                    {item.thumbnailSrc ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.thumbnailSrc}
                        alt={item.title}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover opacity-85 transition duration-300 group-hover:scale-[1.02] group-hover:opacity-100"
                      />
                    ) : null}

                    <span className="absolute top-3 left-3 rounded-sm bg-ink/85 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-canvas">
                      {item.topic}
                    </span>
                    <span className="absolute top-3 right-3 rounded-sm bg-ink/85 px-2.5 py-1 font-mono text-[0.65rem] tabular-nums tracking-[0.1em] text-canvas/85">
                      {item.duration}
                    </span>

                    <span className="relative z-10 flex size-14 items-center justify-center rounded-none border-0 bg-ink/90 text-canvas shadow-md transition duration-200 group-hover:scale-105 group-hover:bg-canvas group-hover:text-ink">
                      <svg
                        viewBox="0 0 24 24"
                        className="ml-0.5 size-6 fill-current"
                        aria-hidden="true"
                      >
                        <path d="M8 5.5v13l10-6.5-10-6.5z" />
                      </svg>
                    </span>
                  </button>
                )}
              </div>
            </div>

            <motion.div
              key={item.id}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: FAST_OUT_EASE }}
              className="flex min-h-44 flex-col justify-between gap-6 p-6 sm:min-h-52 sm:p-8 lg:min-h-0"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted tabular-nums">
                  {item.week} · Episode {item.number}
                </p>
                <h3 className="mt-3 font-sans text-xl leading-snug font-semibold text-ink sm:text-2xl">
                  {item.title}
                </h3>
              </div>

              {/* Episode thumbnail strip */}
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-3">
                {items.map((ep, idx) => {
                  const active = idx === current;
                  return (
                    <button
                      key={ep.id}
                      type="button"
                      onClick={() => goTo(idx)}
                      aria-label={`Select ${ep.week} Episode ${ep.number}`}
                      aria-current={active ? "true" : undefined}
                      className={`group relative flex items-center gap-2 border p-1.5 text-left transition-colors ${
                        active
                          ? "border-ink bg-surface text-ink"
                          : "border-line bg-canvas text-muted hover:border-line-strong hover:text-ink"
                      }`}
                    >
                      {ep.thumbnailSrc ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={ep.thumbnailSrc}
                          alt=""
                          loading="lazy"
                          className="h-10 w-7 shrink-0 object-cover"
                        />
                      ) : null}
                      <div className="min-w-0">
                        <p className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.12em] tabular-nums">
                          Ep {ep.number}
                        </p>
                        <p className="truncate font-mono text-[0.6rem] text-muted tabular-nums">
                          {ep.duration}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Carousel Controls Bar */}
          <div className="flex items-center justify-between gap-4 border-t border-line bg-surface/70 px-4 py-3 sm:px-6">
            <button
              type="button"
              onClick={() => goTo(current - 1)}
              aria-label="Previous episode"
              className="inline-flex size-9 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-none border-0 bg-canvas text-ink transition-[background-color,color,transform] duration-150 active:scale-95 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-ink [@media(hover:hover)_and_(pointer:fine)]:hover:text-canvas"
            >
              <span aria-hidden="true">←</span>
            </button>

            <div
              className="flex flex-wrap items-center justify-center gap-1.5"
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
                    className={`size-2.5 transition-colors ${
                      active ? "bg-ink" : "bg-line-strong hover:bg-muted"
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => goTo(current + 1)}
              aria-label="Next episode"
              className="inline-flex size-9 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-none border-0 bg-canvas text-ink transition-[background-color,color,transform] duration-150 active:scale-95 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-ink [@media(hover:hover)_and_(pointer:fine)]:hover:text-canvas"
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </article>
        </motion.div>
      </div>
    </section>
  );
}
