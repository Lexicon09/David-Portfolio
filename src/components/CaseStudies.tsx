"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { SectionHeading } from "@/components/ui";
import { caseStudies, type CaseStudy } from "@/content/site";

const steps = [
  { key: "challenge", label: "Challenge" },
  { key: "approach", label: "Approach" },
  { key: "result", label: "Result" },
] as const;

function CaseStudyCard({ cs }: { cs: CaseStudy }) {
  return (
    <li
      className={`flex flex-col rounded-xl border bg-ink p-5 sm:p-6 ${
        cs.featured ? "border-gold/45" : "border-line"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3.5">
          {cs.logoSrc ? (
            <div
              className={`flex h-12 w-24 shrink-0 items-center justify-center rounded-lg px-2 py-1.5 ${
                cs.lightLogoBg
                  ? "bg-paper/95"
                  : "border border-line/70 bg-panel/80"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={cs.logoSrc}
                alt={`${cs.client} logo`}
                loading="lazy"
                className="max-h-9 w-full object-contain"
              />
            </div>
          ) : (
            <div
              aria-hidden="true"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-gold/40 bg-gold/10 font-serif text-base font-semibold tracking-wider text-gold-soft"
            >
              {cs.badgeText ?? cs.client.slice(0, 2).toUpperCase()}
            </div>
          )}

          <div className="min-w-0">
            <h3 className="font-serif text-xl leading-snug text-paper">
              {cs.client}
            </h3>
            <p className="mt-1 text-xs uppercase tracking-wider text-muted">
              {cs.sector}
            </p>
          </div>
        </div>

        {cs.featured ? (
          <span className="shrink-0 rounded-full border border-gold/40 bg-gold/10 px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-gold-soft">
            Featured
          </span>
        ) : null}
      </div>

      <dl className="mt-5 flex flex-1 flex-col gap-4">
        {steps.map((s) => (
          <div key={s.key}>
            <dt
              className={`text-xs font-semibold uppercase tracking-[0.18em] ${
                s.key === "result" ? "text-gold" : "text-muted"
              }`}
            >
              {s.label}
            </dt>
            <dd
              className={`mt-1 leading-relaxed ${
                s.key === "result" ? "text-paper" : "text-sm text-paper/80"
              }`}
            >
              {cs[s.key]}
            </dd>
          </div>
        ))}
      </dl>
    </li>
  );
}

export function CaseStudies() {
  const categories = caseStudies.categories;
  const [activeId, setActiveId] = useState(categories[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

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
    setActiveId(categories[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <section id="work" className="border-t border-line bg-panel">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-14">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Selected work"
            title="Outcomes, not opinions."
          />

          <div
            role="tablist"
            aria-label="Case study categories"
            className="mb-6 flex w-full overflow-x-auto border-b border-line sm:mb-8 sm:w-auto"
          >
            {categories.map((cat, index) => {
              const selected = cat.id === activeId;
              return (
                <button
                  key={cat.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${cat.id}`}
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(cat.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`relative shrink-0 px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:text-sm ${
                    selected
                      ? "text-gold-soft after:absolute after:inset-x-0 after:bottom-0 after:border-b-2 after:border-gold"
                      : "text-muted hover:text-paper"
                  }`}
                >
                  {cat.label}{" "}
                  <span className="ml-1 tabular-nums opacity-75">
                    ({cat.items.length})
                  </span>
                </button>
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
              <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {cat.items.map((cs) => (
                  <CaseStudyCard key={cs.client} cs={cs} />
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
