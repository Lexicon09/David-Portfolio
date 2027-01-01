"use client";

import { motion } from "motion/react";
import { useShouldReduceMotion } from "@animate-ui/react/utils/motion";
import { SectionHeading } from "@/components/ui";
import { engagement } from "@/content/site";

const FAST_OUT_EASE = [0.22, 1, 0.36, 1] as const;

export function Engagement() {
  const reduceMotion = useShouldReduceMotion();
  const { models } = engagement;

  return (
    <section id="engagement" className="border-b border-line bg-canvas">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-24">
        <SectionHeading
          eyebrow={engagement.eyebrow}
          title={engagement.title}
        />

        <ul className="grid border-t border-l border-line md:grid-cols-3">
          {models.map((model, idx) => (
            <motion.li
              key={model.id}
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
              <div className="space-y-3">
                <span className="block font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted tabular-nums">
                  {model.number}
                </span>
                <h3 className="font-sans text-lg leading-snug font-semibold text-ink">
                  {model.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink/85 sm:text-base">
                  {model.description}
                </p>
              </div>

              <div className="border-t border-line pt-4">
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted">
                  {model.audience}
                </p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
