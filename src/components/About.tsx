import { SectionHeading } from "@/components/ui";
import { about } from "@/content/site";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-14">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
        <SectionHeading
          eyebrow="About"
          title="Sales operator. Early-stage investor."
        />
        <div className="flex max-w-prose flex-col gap-4 text-base leading-relaxed text-paper/90 sm:text-lg">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <p className="border-l-2 border-gold/50 pl-4 text-sm text-muted sm:text-base">
            {about.tradingNote}
          </p>
        </div>
      </div>
    </section>
  );
}
