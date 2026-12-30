"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Eyebrow } from "@/components/ui";
import { about } from "@/content/site";

const QUOTE_MARKER = "My approach is simple";

type TextBlock =
  | { type: "paragraph"; words: string[] }
  | { type: "quote"; words: string[] };

export function About() {
  const trackRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);

  const { blocks, totalWords } = useMemo(() => {
    const body: string[] = [];
    let quote: string | null = null;
    for (const p of about.paragraphs) {
      const at = p.indexOf(QUOTE_MARKER);
      if (at === -1 || quote) {
        body.push(p);
        continue;
      }
      const before = p.slice(0, at).trim();
      if (before) body.push(before);
      quote = p.slice(at).trim();
    }

    const built: TextBlock[] = body.map((p) => ({
      type: "paragraph",
      words: p.split(/\s+/).filter(Boolean),
    }));
    if (quote) {
      built.push({
        type: "quote",
        words: quote.split(/\s+/).filter(Boolean),
      });
    }

    const count = built.reduce((sum, b) => sum + b.words.length, 0);
    return { blocks: built, totalWords: count };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setProgress(1));
      return () => cancelAnimationFrame(id);
    }

    let rafId = 0;

    function update() {
      rafId = 0;
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) {
        setProgress(1);
        return;
      }
      const next = Math.max(0, Math.min(1, -rect.top / scrollable));
      setProgress(next);
    }

    function onScroll() {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    }

    rafId = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const blocksWithOffsets = useMemo(
    () =>
      blocks.reduce<Array<TextBlock & { startIndex: number }>>((acc, block) => {
        const prev = acc[acc.length - 1];
        const startIndex = prev ? prev.startIndex + prev.words.length : 0;
        acc.push({ ...block, startIndex });
        return acc;
      }, []),
    [blocks]
  );

  function wordOpacity(wordIndex: number) {
    if (totalWords <= 0) return 1;
    const local = Math.max(
      0,
      Math.min(1, (progress * (totalWords + 2) - wordIndex) / 2.5)
    );
    return 0.24 + local * 0.76;
  }

  return (
    <section
      id="about"
      ref={trackRef}
      className="relative min-h-[210dvh] border-b border-line bg-surface/60 sm:min-h-[230dvh]"
    >
      <div className="sticky top-16 flex min-h-[calc(100dvh-4rem)] items-center py-8 sm:py-14">
        <div className="mx-auto grid w-full max-w-6xl gap-6 px-5 sm:gap-10 sm:px-6 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div className="flex flex-col gap-3 sm:gap-5">
            <Eyebrow>
              <span className="font-semibold text-ink">02</span>
              <span className="mx-2 text-line-strong">/</span>
              About
            </Eyebrow>
            <h2 className="font-sans text-[clamp(1.6rem,1.1rem+2.4vw,3.1rem)] leading-[1.06] font-semibold tracking-tight">
              {about.headingLines.map((line, index) => (
                <span key={line} className="block text-ink">
                  {line}
                  {index < about.headingLines.length - 1 ? " " : null}
                </span>
              ))}
            </h2>
          </div>

          <div className="flex max-w-prose flex-col gap-4 text-sm leading-relaxed sm:gap-6 sm:text-lg">
            {blocksWithOffsets.map((block, bIdx) =>
              block.type === "paragraph" ? (
                <p key={bIdx} className="text-ink">
                  {block.words.map((word, wIdx) => (
                    <span
                      key={`${bIdx}-${wIdx}`}
                      style={{ opacity: wordOpacity(block.startIndex + wIdx) }}
                      className="transition-opacity duration-75"
                    >
                      {word}{" "}
                    </span>
                  ))}
                </p>
              ) : (
                <figure
                  key={bIdx}
                  className="mt-1 rounded-none border border-line-strong bg-canvas p-4 text-ink sm:mt-4 sm:p-7"
                >
                  <span
                    aria-hidden="true"
                    className="block font-serif text-3xl leading-none text-muted sm:text-4xl"
                  >
                    “
                  </span>
                  <blockquote className="mt-1.5 font-serif text-[clamp(1.05rem,0.9rem+0.9vw,1.5rem)] leading-snug text-ink sm:mt-2">
                    {block.words.map((word, wIdx) => (
                      <span
                        key={`${bIdx}-${wIdx}`}
                        style={{ opacity: wordOpacity(block.startIndex + wIdx) }}
                        className="transition-opacity duration-75"
                      >
                        {word}{" "}
                      </span>
                    ))}
                  </blockquote>
                </figure>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
