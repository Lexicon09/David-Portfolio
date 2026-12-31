"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { LayoutGroup } from "motion/react";
import {
  ReducedMotionConfig,
  useShouldReduceMotion,
} from "@animate-ui/react/utils/motion";
import { notifyCardLanded, notifySplashDone } from "@/lib/splashEvents";

export type ChoreographyStage =
  | "splash"
  | "exit-counter"
  | "morph"
  | "reveal-copy"
  | "reveal-buttons"
  | "done";

type ChoreographyContextValue = {
  stage: ChoreographyStage;
  progress: number;
  hasMorphed: boolean;
  copyVisible: boolean;
  buttonsVisible: boolean;
  skip: () => void;
};

const ChoreographyContext = createContext<ChoreographyContextValue | null>(
  null
);

export const FAST_OUT_EASE = [0.22, 1, 0.36, 1] as const;

export const BUTTON_SPRING = {
  type: "spring",
  stiffness: 380,
  damping: 24,
} as const;

function ChoreographyTimeline({ children }: { children: ReactNode }) {
  const reduceMotion = useShouldReduceMotion();
  const [stage, setStage] = useState<ChoreographyStage>("splash");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reduceMotion) {
      notifyCardLanded();
      notifySplashDone();
      return;
    }

    let rafId = 0;
    const start = performance.now();
    const COUNT_MS = 1750;

    function tick(now: number) {
      const t = Math.min((now - start) / COUNT_MS, 1);
      // Smooth fast-out count progression
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    }

    rafId = requestAnimationFrame(tick);

    // Stage 2: 2.20s - 2.55s (holds briefly at 100% first, then fades counter & flanking names)
    const tExitCounter = setTimeout(() => setStage("exit-counter"), 2200);
    // Stage 3: 2.50s - 3.40s — shared-element morph + logo glide
    const tMorph = setTimeout(() => setStage("morph"), 2500);
    // Stage 4: 3.20s - 4.35s — caption wipe + staggered text + nav links
    const tCopy = setTimeout(() => {
      setStage("reveal-copy");
      notifyCardLanded();
    }, 3200);
    // Stage 5: 4.20s - 4.95s — button entrances last
    const tButtons = setTimeout(() => {
      setStage("reveal-buttons");
      notifySplashDone();
    }, 4200);
    // Stage 6: 5.05s — settle & unmount splash backdrop
    const tDone = setTimeout(() => setStage("done"), 5050);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(tExitCounter);
      clearTimeout(tMorph);
      clearTimeout(tCopy);
      clearTimeout(tButtons);
      clearTimeout(tDone);
    };
  }, [reduceMotion]);

  function skip() {
    setProgress(100);
    setStage("done");
    notifyCardLanded();
    notifySplashDone();
  }

  const activeStage: ChoreographyStage = reduceMotion ? "done" : stage;
  const activeProgress = reduceMotion ? 100 : progress;

  const hasMorphed =
    activeStage === "morph" ||
    activeStage === "reveal-copy" ||
    activeStage === "reveal-buttons" ||
    activeStage === "done";

  const copyVisible =
    activeStage === "reveal-copy" ||
    activeStage === "reveal-buttons" ||
    activeStage === "done";

  const buttonsVisible =
    activeStage === "reveal-buttons" || activeStage === "done";

  return (
    <ChoreographyContext.Provider
      value={{
        stage: activeStage,
        progress: activeProgress,
        hasMorphed,
        copyVisible,
        buttonsVisible,
        skip,
      }}
    >
      <LayoutGroup>{children}</LayoutGroup>
    </ChoreographyContext.Provider>
  );
}

export function ChoreographyProvider({ children }: { children: ReactNode }) {
  return (
    <ReducedMotionConfig remount>
      <ChoreographyTimeline>{children}</ChoreographyTimeline>
    </ReducedMotionConfig>
  );
}

export function useChoreography(): ChoreographyContextValue {
  const ctx = useContext(ChoreographyContext);
  if (!ctx) {
    throw new Error(
      "useChoreography must be used inside <ChoreographyProvider>"
    );
  }
  return ctx;
}
