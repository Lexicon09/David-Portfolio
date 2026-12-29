import { about } from "@/content/site";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-14">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
        <div className="mb-2 flex flex-col gap-2 sm:mb-0">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
            About
          </p>
          <h2 className="font-serif text-[clamp(1.75rem,1.2rem+2vw,2.5rem)] leading-tight">
            {about.headingLines.map((line, index) => (
              <span key={line} className="block">
                {line}
                {index < about.headingLines.length - 1 ? " " : null}
              </span>
            ))}
          </h2>
        </div>

        <div className="flex max-w-prose flex-col gap-4 text-base leading-relaxed text-paper/90 sm:text-lg">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
