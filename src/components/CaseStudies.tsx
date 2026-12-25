import { SectionHeading } from "@/components/ui";
import { caseStudies } from "@/content/site";

const steps = [
  { key: "challenge", label: "Challenge" },
  { key: "approach", label: "Approach" },
  { key: "result", label: "Result" },
] as const;

export function CaseStudies() {
  return (
    <section
      id="work"
      className="border-t border-line bg-panel"
    >
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-14">
        <SectionHeading
          eyebrow="Selected work"
          title="Outcomes, not opinions."
        />
        <ul className="grid gap-5 lg:grid-cols-3">
          {caseStudies.items.map((cs) => (
            <li
              key={cs.client}
              className="flex flex-col rounded-xl border border-line bg-ink p-5 sm:p-6"
            >
              <h3 className="font-serif text-xl">{cs.client}</h3>
              <p className="mt-1 text-xs uppercase tracking-wider text-muted">
                {cs.sector}
              </p>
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
                        s.key === "result"
                          ? "text-paper"
                          : "text-sm text-paper/80"
                      }`}
                    >
                      {cs[s.key]}
                    </dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
