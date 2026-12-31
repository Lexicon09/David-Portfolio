"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { motion } from "motion/react";
import { spring, useShouldReduceMotion } from "@animate-ui/react/utils/motion";
import { SectionHeading } from "@/components/ui";
import { caseStudies, type CaseStudy } from "@/content/site";

const FAST_OUT_EASE = [0.22, 1, 0.36, 1] as const;

const steps = [
  { key: "challenge", label: "Challenge" },
  { key: "approach", label: "Approach" },
  { key: "result", label: "Result" },
] as const;

function CaseStudyAccordionRow({
  cs,
  index,
  isOpen,
  onToggle,
  reduceMotion,
}: {
  cs: CaseStudy;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
  reduceMotion: boolean;
}) {
  const panelId = `cs-panel-${cs.client.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <motion.li
      initial={
        reduceMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 14, filter: "blur(2px)" }
      }
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.05, 0.25),
        ease: FAST_OUT_EASE,
      }}
      className="border-b border-line first:border-t"
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
        className="group flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:bg-surface/60 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink sm:px-4 sm:py-6"
      >
        <div className="flex min-w-0 items-center gap-4 sm:gap-6">
          <span className="w-7 shrink-0 font-mono text-xs tracking-[0.18em] text-muted tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>

          {cs.logoSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={cs.logoSrc}
              alt={`${cs.client} logo`}
              loading="lazy"
              className="h-5 w-5 shrink-0 object-contain sm:h-6 sm:w-6"
            />
          ) : (
            <span
              aria-hidden="true"
              className="inline-flex w-8 shrink-0 justify-center font-mono text-sm font-bold tracking-wider text-ink"
            >
              {cs.badgeText ?? cs.client.slice(0, 2).toUpperCase()}
            </span>
          )}

          <div className="min-w-0">
            <h3 className="truncate font-sans text-base font-semibold text-ink sm:text-lg">
              {cs.client}
            </h3>
            <p className="mt-0.5 truncate font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted">
              {cs.sector}
            </p>
          </div>
        </div>

        <span
          aria-hidden="true"
          className="flex size-9 shrink-0 items-center justify-center font-mono text-xl leading-none text-muted transition-colors group-hover:text-ink"
        >
          {isOpen ? "×" : "+"}
        </span>
      </button>

      {isOpen ? (
        <motion.div
          id={panelId}
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: FAST_OUT_EASE }}
          className="border-t border-line bg-surface/50 px-4 py-6 sm:px-16"
        >
          <dl className="grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.key}>
                <dt
                  className={`font-mono text-[0.6rem] uppercase tracking-[0.18em] ${
                    s.key === "result" ? "font-semibold text-ink" : "text-muted"
                  }`}
                >
                  {s.label}
                </dt>
                <dd
                  className={`mt-2 text-sm leading-relaxed ${
                    s.key === "result" ? "font-medium text-ink" : "text-ink/80"
                  }`}
                >
                  {cs[s.key]}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      ) : null}
    </motion.li>
  );
}

export function CaseStudies() {
  const categories = caseStudies.categories;
  const [activeId, setActiveId] = useState(categories[0].id);
  const [openClient, setOpenClient] = useState<string | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const reduceMotion = useShouldReduceMotion();

  function selectCategory(id: typeof activeId) {
    setActiveId(id);
    setOpenClient(null);
  }

  function handleTabKeyDown(
    e: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") {
      nextIndex = (index + 1) % categories.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex = (index - 1 + categories.length) % categories.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = categories.length - 1;
    }
    if (nextIndex === null) return;
    e.preventDefault();
    selectCategory(categories[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <section id="work" className="border-b border-line bg-canvas">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-24">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Selected work"
            title="Outcomes, not opinions."
          />

          <div
            role="tablist"
            aria-label="Case study categories"
            className="mb-8 flex w-full flex-wrap gap-2 lg:mb-12 lg:w-auto"
          >
            {categories.map((cat, index) => {
              const selected = cat.id === activeId;
              return (
                <motion.button
                  key={cat.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${cat.id}`}
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectCategory(cat.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  whileTap={reduceMotion ? undefined : { transform: "scale(0.97)" }}
                  className={`relative h-9 shrink-0 overflow-hidden rounded-none border-0 bg-surface px-4 font-mono text-[0.65rem] uppercase tracking-[0.16em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:text-[0.7rem] ${
                    selected
                      ? "text-canvas"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {selected ? (
                    <motion.span
                      layoutId="case-study-tab-pill"
                      transition={spring.selection}
                      aria-hidden="true"
                      className="absolute inset-0 bg-ink"
                    />
                  ) : null}
                  <span className="relative z-10">
                    {cat.label}{" "}
                    <span className="ml-1 tabular-nums opacity-75">
                      ({cat.items.length})
                    </span>
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {categories.map((cat) => {
          const selected = cat.id === activeId;
          return (
            <div
              key={cat.id}
              role="tabpanel"
              id={`panel-${cat.id}`}
              aria-labelledby={`tab-${cat.id}`}
              hidden={!selected}
            >
              <ul>
                {cat.items.map((cs, i) => (
                  <CaseStudyAccordionRow
                    key={cs.client}
                    cs={cs}
                    index={i}
                    isOpen={openClient === cs.client}
                    reduceMotion={reduceMotion}
                    onToggle={() =>
                      setOpenClient((prev) =>
                        prev === cs.client ? null : cs.client
                      )
                    }
                  />
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
