"use client";

import { motion } from "motion/react";
import { useShouldReduceMotion } from "@animate-ui/react/utils/motion";
import { SectionHeading } from "@/components/ui";
import { ventures } from "@/content/site";

const FAST_OUT_EASE = [0.22, 1, 0.36, 1] as const;

export function Ventures() {
  const reduceMotion = useShouldReduceMotion();

  return (
    <section id="ventures" className="border-b border-line bg-canvas">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-24">
        <SectionHeading eyebrow={ventures.eyebrow} title={ventures.title} />

        <ul className="grid border-t border-l border-line md:grid-cols-2">
          {ventures.items.map((venture, idx) => (
            <motion.li
              key={venture.id}
              initial={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 18, filter: "blur(2px)" }
              }
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: FAST_OUT_EASE,
              }}
              className="flex flex-col justify-between gap-6 border-r border-b border-line p-6 transition-colors duration-200 hover:bg-surface/40 sm:p-8"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div
                      aria-hidden="true"
                      className="flex size-10 shrink-0 items-center justify-center border border-line bg-surface font-mono text-xs font-bold tracking-wider text-ink"
                    >
                      {venture.initials}
                    </div>
                    <h3 className="font-sans text-lg font-semibold tracking-tight text-ink sm:text-xl">
                      {venture.name}
                    </h3>
                  </div>

                  <span className="border border-line bg-surface px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted">
                    {venture.role}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-ink/85 sm:text-base">
                  {venture.description}
                </p>
              </div>

              <div className="flex flex-col items-start justify-between gap-3 border-t border-line pt-4 sm:flex-row sm:items-center">
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted">
                  {venture.proofTag}
                </span>

                <a
                  href={venture.href}
                  className="inline-flex items-center gap-0.5 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-ink transition-colors hover:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  <span>{venture.ctaLabel}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
