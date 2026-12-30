"use client";

import { useEffect, useRef, useState } from "react";
import { ODLogo } from "@/components/ODLogo";
import { notifyCardLanded, notifySplashDone } from "@/lib/splashEvents";
import { site } from "@/content/site";

type Phase = "counting" | "fadeTexts" | "moveCard" | "moveLogo" | "done";

type TransformDelta = {
  x: number;
  y: number;
  scale: number;
};

const COUNT_DURATION_MS = 1400;
const FADE_TEXTS_MS = 280;
const MOVE_CARD_MS = 680;
const MOVE_LOGO_MS = 540;

function computeDelta(
  fromEl: HTMLElement | null,
  toId: string
): TransformDelta | null {
  if (!fromEl) return null;
  const toEl = document.getElementById(toId);
  if (!toEl) return null;

  const from = fromEl.getBoundingClientRect();
  const to = toEl.getBoundingClientRect();
  if (from.width === 0 || to.width === 0) return null;

  const x = to.left + to.width / 2 - (from.left + from.width / 2);
  const y = to.top + to.height / 2 - (from.top + from.height / 2);
  const scale = to.width / from.width;

  return { x, y, scale };
}

export function SplashScreen() {
  const [phase, setPhase] = useState<Phase>("counting");
  const [progress, setProgress] = useState(0);
  const [namesVisible, setNamesVisible] = useState(false);
  const [subtitlesVisible, setSubtitlesVisible] = useState(false);
  const [logoDelta, setLogoDelta] = useState<TransformDelta | null>(null);
  const [cardDelta, setCardDelta] = useState<TransformDelta | null>(null);

  const logoRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const t1 = requestAnimationFrame(() => setNamesVisible(true));
    const subTimer = setTimeout(() => setSubtitlesVisible(true), 320);

    let rafId = 0;
    let fadeTimer: ReturnType<typeof setTimeout> | undefined;
    let cardTimer: ReturnType<typeof setTimeout> | undefined;
    let logoTimer: ReturnType<typeof setTimeout> | undefined;
    const start = performance.now();

    function tick(now: number) {
      const elapsed = now - start;
      const t = Math.min(elapsed / COUNT_DURATION_MS, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        // Step 1: Fade out flanking texts & counter first
        setPhase("fadeTexts");
        fadeTimer = setTimeout(() => {
          // Step 2: Move & zoom video card into Hero slot
          setCardDelta(computeDelta(cardRef.current, "hero-video-media"));
          setPhase("moveCard");

          cardTimer = setTimeout(() => {
            // Seamless handoff to Hero card before moving the logo
            notifyCardLanded();
            setLogoDelta(computeDelta(logoRef.current, "header-logo"));
            setPhase("moveLogo");

            logoTimer = setTimeout(() => {
              // Seamless handoff to Header logo, then reveal nav links & buttons
              notifySplashDone();
              setPhase("done");
            }, MOVE_LOGO_MS);
          }, MOVE_CARD_MS);
        }, FADE_TEXTS_MS);
      }
    }

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(t1);
      clearTimeout(subTimer);
      cancelAnimationFrame(rafId);
      if (fadeTimer) clearTimeout(fadeTimer);
      if (cardTimer) clearTimeout(cardTimer);
      if (logoTimer) clearTimeout(logoTimer);
    };
  }, []);

  function handleSkip() {
    notifySplashDone();
    setPhase("done");
  }

  if (phase === "done") return null;

  const hideTexts = phase !== "counting";
  const cardMoved = phase === "moveCard" || phase === "moveLogo";
  const cardHandedOff = phase === "moveLogo";
  const logoMoving = phase === "moveLogo";

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading ${site.name}`}
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden px-5 py-6 text-ink sm:px-8 sm:py-8"
    >
      {/* Backdrop fades out as the card glides into the Hero */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-canvas transition-opacity duration-500 ease-out ${
          cardMoved ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="bg-bw-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]" />
      </div>

      {/* Top: Centered Logo (glides to header left AFTER card lands) + Skip */}
      <div className="relative z-20 flex items-center justify-between">
        <span className="w-12" aria-hidden="true" />
        <div
          ref={logoRef}
          style={
            logoMoving && logoDelta
              ? {
                  transform: `translate3d(${logoDelta.x}px, ${logoDelta.y}px, 0) scale(${logoDelta.scale})`,
                }
              : undefined
          }
          className="inline-flex transition-transform duration-[540ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform motion-reduce:transition-none"
        >
          <ODLogo className="size-8 text-ink sm:size-9" />
        </div>
        <button
          type="button"
          onClick={handleSkip}
          className={`inline-flex min-h-9 w-12 items-center justify-end font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted transition-opacity duration-200 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
            hideTexts ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          Skip
        </button>
      </div>

      {/* Center: Flanking Name + Static Video Card */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center justify-center gap-5 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-8 md:gap-12">
        {/* Left: Ogunsami arrives first, then Founder of SALIN meets it */}
        <div className="flex flex-col items-center text-center sm:items-end sm:text-right">
          <span
            className={`font-sans text-2xl font-bold tracking-[0.06em] text-ink uppercase transition-all duration-350 ease-out sm:text-3xl md:text-4xl ${
              hideTexts
                ? "-translate-x-3 opacity-0"
                : namesVisible
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-4 opacity-0"
            }`}
          >
            Ogunsami
          </span>
          <span
            className={`mt-1 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted transition-all duration-350 ease-out sm:text-[0.68rem] ${
              hideTexts
                ? "translate-y-1 opacity-0"
                : subtitlesVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-3 opacity-0"
            }`}
          >
            {site.salinLine}
          </span>
        </div>

        {/* Center Video Card — static frame during splash, glides to Hero slot first */}
        {cardHandedOff ? (
          <div className="aspect-[10/11] w-36 opacity-0 sm:w-44 md:w-52" />
        ) : (
          <div
            ref={cardRef}
            style={
              cardMoved && cardDelta
                ? {
                    transform: `translate3d(${cardDelta.x}px, ${cardDelta.y}px, 0) scale(${cardDelta.scale})`,
                  }
                : undefined
            }
            className="relative aspect-[10/11] w-36 overflow-hidden border border-line-strong bg-surface shadow-2xl transition-transform duration-[680ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform motion-reduce:transition-none sm:w-44 md:w-52"
          >
            {site.portraitSrc ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={site.portraitSrc}
                alt=""
                className="h-full w-full object-cover"
              />
            ) : site.heroVideo.src ? (
              <video
                className="h-full w-full object-cover"
                src={site.heroVideo.src}
                muted
                playsInline
                preload="metadata"
                aria-hidden="true"
              />
            ) : null}
          </div>
        )}

        {/* Right: David arrives first, then Sales & Investment meets it */}
        <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
          <span
            className={`font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted transition-all duration-350 ease-out sm:text-[0.68rem] ${
              hideTexts
                ? "-translate-y-1 opacity-0"
                : subtitlesVisible
                  ? "translate-y-0 opacity-100"
                  : "-translate-y-3 opacity-0"
            }`}
          >
            Sales &amp; Investment
          </span>
          <span
            className={`mt-1 font-sans text-2xl font-bold tracking-[0.06em] text-ink uppercase transition-all duration-350 ease-out sm:text-3xl md:text-4xl ${
              hideTexts
                ? "translate-x-3 opacity-0"
                : namesVisible
                  ? "translate-x-0 opacity-100"
                  : "translate-x-4 opacity-0"
            }`}
          >
            David
          </span>
        </div>
      </div>

      {/* Bottom: Percentage Counter */}
      <div
        className={`relative z-10 flex justify-center transition-opacity duration-250 ${
          hideTexts ? "opacity-0" : "opacity-100"
        }`}
      >
        <span className="font-mono text-xs tabular-nums tracking-[0.22em] text-muted">
          {progress}%
        </span>
      </div>
    </div>
  );
}
