"use client";

import { useEffect, useRef, useState, type ButtonHTMLAttributes } from "react";
import {
  isCardLanded,
  isSplashFinished,
  onCardLanded,
  onSplashDone,
} from "@/lib/splashEvents";

export function useCardLanded(): boolean {
  const [landed, setLanded] = useState(false);

  useEffect(() => {
    if (isCardLanded()) {
      setLanded(true);
      return;
    }
    return onCardLanded(() => setLanded(true));
  }, []);

  return landed;
}

export function useSplashDone(): boolean {
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (isSplashFinished()) {
      setDone(true);
      return;
    }
    return onSplashDone(() => setDone(true));
  }, []);

  return done;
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

export function Eyebrow({
  children,
  className = "",
}: {
  children: React.ReactNode;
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
  return (
    <div className="mb-10 flex flex-col gap-3 sm:mb-12">
      <Eyebrow>
        {index ? <span className="font-semibold text-ink">{index}</span> : null}
        {index ? <span className="mx-2 text-line-strong">/</span> : null}
        {eyebrow}
      </Eyebrow>
      <h2 className="font-sans text-[clamp(2rem,1.3rem+2.5vw,3.1rem)] leading-[1.06] font-semibold tracking-tight text-ink">
        {title}
      </h2>
    </div>
  );
}

const arrowGlyph = {
  right: "→",
  "top-right": "↗",
  down: "↓",
} as const;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = "right",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  arrow?: keyof typeof arrowGlyph;
  className?: string;
}) {
  const { ref, revealed } = useButtonReveal<HTMLAnchorElement>();

  const base =
    "group relative inline-flex h-9 items-center justify-center overflow-hidden rounded-none border-0 px-5 text-xs font-medium active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";
  const textColor =
    variant === "primary"
      ? "text-canvas"
      : "text-ink group-hover:text-canvas";
  const bgColor =
    variant === "primary"
      ? "bg-ink group-hover:bg-neutral-200"
      : "bg-surface group-hover:bg-ink";
  const glyph = arrowGlyph[arrow];

  return (
    <a ref={ref} href={href} className={`${base} ${textColor} ${className}`}>
      <span
        aria-hidden="true"
        className={`absolute inset-0 origin-left transition-[transform,background-color] duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${bgColor} ${
          revealed ? "scale-x-100" : "scale-x-0"
        }`}
      />
      <span
        className={`relative z-10 inline-flex items-center gap-1.5 overflow-hidden transition-[opacity,transform] duration-300 delay-[280ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
          revealed ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
      >
        <span className="inline-flex items-center gap-1.5 transition-transform duration-300 ease-out group-hover:-translate-y-full">
          {children}
          <span aria-hidden="true">{glyph}</span>
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 inline-flex translate-y-full items-center gap-1.5 transition-transform duration-300 ease-out group-hover:translate-y-0"
        >
          {children}
          <span>{glyph}</span>
        </span>
      </span>
    </a>
  );
}

export function RevealButton({
  children,
  arrow = "right",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  arrow?: keyof typeof arrowGlyph;
}) {
  const { ref, revealed } = useButtonReveal<HTMLButtonElement>();
  const glyph = arrowGlyph[arrow];

  return (
    <button
      ref={ref}
      className={`group relative inline-flex h-9 items-center justify-center overflow-hidden rounded-none border-0 px-5 text-xs font-medium text-canvas active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${className}`}
      {...props}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-0 origin-left bg-ink transition-[transform,background-color] duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-neutral-200 motion-reduce:transition-none ${
          revealed ? "scale-x-100" : "scale-x-0"
        }`}
      />
      <span
        className={`relative z-10 inline-flex items-center gap-1.5 overflow-hidden transition-[opacity,transform] duration-300 delay-[280ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
          revealed ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
      >
        <span className="inline-flex items-center gap-1.5 transition-transform duration-300 ease-out group-hover:-translate-y-full">
          {children}
          <span aria-hidden="true">{glyph}</span>
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 inline-flex translate-y-full items-center gap-1.5 transition-transform duration-300 ease-out group-hover:translate-y-0"
        >
          {children}
          <span>{glyph}</span>
        </span>
      </span>
    </button>
  );
}
