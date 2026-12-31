"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";
import { motion } from "motion/react";
import { useShouldReduceMotion } from "@animate-ui/react/utils/motion";
import {
  isCardLanded,
  isSplashFinished,
  onCardLanded,
  onSplashDone,
} from "@/lib/splashEvents";

const FAST_OUT_EASE = [0.22, 1, 0.36, 1] as const;

export function useCardLanded(): boolean {
  return useSyncExternalStore(onCardLanded, isCardLanded, () => false);
}

export function useSplashDone(): boolean {
  return useSyncExternalStore(onSplashDone, isSplashFinished, () => false);
}

export function useButtonReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const splashDone = useSplashDone();
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, revealed: splashDone && inView };
}

export function ScrollReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduceMotion = useShouldReduceMotion();

  return (
    <motion.div
      initial={
        reduceMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 18, filter: "blur(2px)" }
      }
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: FAST_OUT_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`font-mono text-[0.7rem] font-medium uppercase tracking-[0.2em] text-muted ${className}`}
    >
      {children}
    </p>
  );
}

export function SectionHeading({
  index,
  eyebrow,
  title,
}: {
  index?: string;
  eyebrow: string;
  title: string;
}) {
  const reduceMotion = useShouldReduceMotion();

  return (
    <motion.div
      initial={
        reduceMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 16, filter: "blur(2px)" }
      }
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: FAST_OUT_EASE }}
      className="mb-10 flex flex-col gap-3 sm:mb-12"
    >
      <Eyebrow>
        {index ? <span className="font-semibold text-ink">{index}</span> : null}
        {index ? <span className="mx-2 text-line-strong">/</span> : null}
        {eyebrow}
      </Eyebrow>
      <h2 className="font-sans text-[clamp(2rem,1.3rem+2.5vw,3.1rem)] leading-[1.06] font-semibold tracking-tight text-ink">
        {title}
      </h2>
    </motion.div>
  );
}

const arrowGlyph = {
  right: "→",
  "top-right": "↗",
  down: "↗",
} as const;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = "right",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  arrow?: keyof typeof arrowGlyph;
  className?: string;
}) {
  const { ref, revealed } = useButtonReveal<HTMLAnchorElement>();
  const reduceMotion = useShouldReduceMotion();

  const isPrimary = variant === "primary";
  const glyph = arrowGlyph[arrow];
  const arrowClass = arrow === "down" ? "inline-block rotate-[135deg]" : undefined;

  return (
    <motion.a
      ref={ref}
      href={href}
      whileTap={reduceMotion ? undefined : { transform: "scale(0.97)" }}
      className={`group relative inline-flex h-10 items-center justify-center overflow-hidden rounded-none px-5 text-xs font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
        isPrimary ? "text-canvas" : "text-ink hover:text-canvas"
      } ${className}`}
    >
      <motion.span
        aria-hidden="true"
        initial={reduceMotion ? { opacity: 0 } : { scaleX: 0 }}
        animate={
          revealed
            ? reduceMotion
              ? { opacity: 1 }
              : { scaleX: 1 }
            : reduceMotion
              ? { opacity: 0 }
              : { scaleX: 0 }
        }
        transition={{ duration: 0.55, ease: FAST_OUT_EASE }}
        style={{ transformOrigin: "left" }}
        className={`absolute inset-0 transition-colors duration-200 ${
          isPrimary
            ? "bg-ink group-hover:bg-neutral-200"
            : "border border-line bg-surface group-hover:bg-ink"
        }`}
      />
      <motion.span
        initial={reduceMotion ? { opacity: 0 } : { y: 6, opacity: 0 }}
        animate={
          revealed
            ? { y: 0, opacity: 1 }
            : reduceMotion
              ? { opacity: 0 }
              : { y: 6, opacity: 0 }
        }
        transition={{
          duration: 0.35,
          delay: revealed ? 0.26 : 0,
          ease: FAST_OUT_EASE,
        }}
        className="relative z-10 inline-flex items-center gap-1.5 overflow-hidden"
      >
        <span className="inline-flex items-center gap-1.5 transition-transform duration-300 ease-out group-hover:-translate-y-full">
          {children}
          <span aria-hidden="true" className={arrowClass}>
            {glyph}
          </span>
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 inline-flex translate-y-full items-center gap-1.5 transition-transform duration-300 ease-out group-hover:translate-y-0"
        >
          {children}
          <span className={arrowClass}>{glyph}</span>
        </span>
      </motion.span>
    </motion.a>
  );
}

export function RevealButton({
  children,
  arrow = "right",
  className = "",
  type = "button",
  onClick,
  disabled,
  "aria-label": ariaLabel,
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  arrow?: keyof typeof arrowGlyph;
}) {
  const { ref, revealed } = useButtonReveal<HTMLButtonElement>();
  const reduceMotion = useShouldReduceMotion();
  const glyph = arrowGlyph[arrow];
  const arrowClass = arrow === "down" ? "inline-block rotate-[135deg]" : undefined;

  return (
    <motion.button
      ref={ref}
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      whileTap={reduceMotion ? undefined : { transform: "scale(0.97)" }}
      className={`group relative inline-flex h-10 items-center justify-center overflow-hidden rounded-none border-0 px-5 text-xs font-medium text-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${className}`}
    >
      <motion.span
        aria-hidden="true"
        initial={reduceMotion ? { opacity: 0 } : { scaleX: 0 }}
        animate={
          revealed
            ? reduceMotion
              ? { opacity: 1 }
              : { scaleX: 1 }
            : reduceMotion
              ? { opacity: 0 }
              : { scaleX: 0 }
        }
        transition={{ duration: 0.55, ease: FAST_OUT_EASE }}
        style={{ transformOrigin: "left" }}
        className="absolute inset-0 bg-ink transition-colors duration-200 group-hover:bg-neutral-200"
      />
      <motion.span
        initial={reduceMotion ? { opacity: 0 } : { y: 6, opacity: 0 }}
        animate={
          revealed
            ? { y: 0, opacity: 1 }
            : reduceMotion
              ? { opacity: 0 }
              : { y: 6, opacity: 0 }
        }
        transition={{
          duration: 0.35,
          delay: revealed ? 0.26 : 0,
          ease: FAST_OUT_EASE,
        }}
        className="relative z-10 inline-flex items-center gap-1.5 overflow-hidden"
      >
        <span className="inline-flex items-center gap-1.5 transition-transform duration-300 ease-out group-hover:-translate-y-full">
          {children}
          <span aria-hidden="true" className={arrowClass}>
            {glyph}
          </span>
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 inline-flex translate-y-full items-center gap-1.5 transition-transform duration-300 ease-out group-hover:translate-y-0"
        >
          {children}
          <span className={arrowClass}>{glyph}</span>
        </span>
      </motion.span>
    </motion.button>
  );
}
