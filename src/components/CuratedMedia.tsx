"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui";
import { media, type VideoItem } from "@/content/site";

function VideoCard({ item }: { item: VideoItem }) {
  const [active, setActive] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-line bg-panel">
      <div className="relative aspect-video w-full bg-ink">
        {active && item.videoSrc && !failed ? (
          <video
            className="h-full w-full object-cover"
            src={item.videoSrc}
            controls
            autoPlay
            playsInline
            onError={() => setFailed(true)}
          />
        ) : active && (!item.videoSrc || failed) ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center">
            <p className="text-xs font-medium text-paper">
              {failed
                ? "Video couldn't load — try again."
                : "Video placeholder ready — clip will play here."}
            </p>
            <button
              type="button"
              onClick={() => {
                setFailed(false);
                setActive(false);
              }}
              className="min-h-9 rounded-full border border-line px-3 text-xs text-muted transition-colors hover:border-gold hover:text-paper"
            >
              Close
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setActive(true)}
            aria-label={`Play video ${item.number}: ${item.title}`}
            className="group relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_40%,rgba(201,169,97,0.14),transparent_65%),linear-gradient(180deg,#141416_0%,#0b0b0c_100%)] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            {item.thumbnailSrc ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={item.thumbnailSrc}
                alt={item.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-80 transition-opacity group-hover:opacity-100"
              />
            ) : null}

            <span className="absolute top-3 left-3 rounded bg-ink/85 px-2 py-0.5 text-[0.65rem] font-medium uppercase tracking-wider text-gold-soft">
              {item.topic}
            </span>
            <span className="absolute top-3 right-3 rounded bg-ink/85 px-2 py-0.5 text-[0.65rem] font-medium tabular-nums text-muted">
              {item.duration}
            </span>

            <span className="relative z-10 flex size-12 items-center justify-center rounded-full border border-gold/70 bg-ink/85 text-gold transition-transform group-hover:scale-105 group-hover:bg-gold group-hover:text-ink">
              <svg
                viewBox="0 0 24 24"
                className="ml-0.5 size-5 fill-current"
                aria-hidden="true"
              >
                <path d="M8 5.5v13l10-6.5-10-6.5z" />
              </svg>
            </span>
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-2 p-4">
        <p className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted">
          Episode {item.number}
        </p>
        <h3 className="font-serif text-base leading-snug text-paper">
          {item.title}
        </h3>
      </div>
    </article>
  );
}

export function CuratedMedia() {
  return (
    <section id="media" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-14">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading eyebrow={media.eyebrow} title={media.title} />
          <a
            href={media.channelHref}
            className="mb-6 inline-flex min-h-11 items-center self-start rounded-full border border-line px-4 text-xs font-semibold uppercase tracking-wider text-gold-soft transition-colors hover:border-gold sm:mb-8"
          >
            {media.channelLabel} →
          </a>
        </div>

        <p className="-mt-4 mb-6 max-w-xl text-sm text-muted sm:mb-8">
          {media.subtitle}
        </p>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {media.items.map((item) => (
            <li key={item.id}>
              <VideoCard item={item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
