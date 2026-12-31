"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { useShouldReduceMotion } from "@animate-ui/react/utils/motion";
import { proof } from "@/content/site";

const FAST_OUT_EASE = [0.22, 1, 0.36, 1] as const;

type ParsedMetric = {
  prefix: string;
  target: number;
  decimals: number;
  suffix: string;
};

function parseMetric(value: string): ParsedMetric {
  const match = value.match(/^([^0-9]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
  if (!match) {
    return { prefix: "", target: 0, decimals: 0, suffix: value };
  }
  const [, prefix, numStr, suffix] = match;
  const dot = numStr.indexOf(".");
  const decimals = dot === -1 ? 0 : numStr.length - dot - 1;
  return {
    prefix,
    target: Number(numStr),
    decimals,
    suffix,
  };
}

function CountUpValue({ value, start }: { value: string; start: boolean }) {
  const { prefix, target, decimals, suffix } = parseMetric(value);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!start) return;

    let rafId = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 0 : 1200;
    const startedAt = performance.now();

    function step(now: number) {
      const progress =
        duration === 0 ? 1 : Math.min((now - startedAt) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplay(target);
      }
    }

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [start, target]);

  const formatted =
    decimals > 0 ? display.toFixed(decimals) : Math.round(display).toString();

  return (
    <>
      {prefix}
      {formatted}
      {suffix}
    </>
  );
}

export function Metrics() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const reduceMotion = useShouldReduceMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    let hasScrolled = false;
    let observer: IntersectionObserver | null = null;

    function startObserving() {
      if (observer || !el) return;
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setVisible(true);
            observer?.disconnect();
          }
        },
        { threshold: 0.35 }
      );
      observer.observe(el);
    }

    function onFirstScroll() {
      if (hasScrolled) return;
      hasScrolled = true;
      startObserving();
      window.removeEventListener("scroll", onFirstScroll);
    }

    window.addEventListener("scroll", onFirstScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onFirstScroll);
      observer?.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Track record metrics"
      className="border-b border-line bg-canvas"
    >
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-16">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {proof.metrics.map((m, idx) => (
            <motion.div
              key={m.label}
              initial={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 18, filter: "blur(2px)" }
              }
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: FAST_OUT_EASE,
              }}
              className="flex flex-col gap-1.5"
            >
              <dd className="font-sans text-[clamp(2rem,1.4rem+2.2vw,3.25rem)] leading-none font-bold tracking-tight tabular-nums text-ink">
                <CountUpValue value={m.value} start={visible} />
              </dd>
              <dt className="font-mono text-[0.65rem] leading-relaxed uppercase tracking-[0.14em] text-muted">
                {m.label}
              </dt>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
