import { SectionHeading } from "@/components/ui";
import { reviews } from "@/content/site";

export function Reviews() {
  return (
    <section id="reviews" className="border-b border-line bg-canvas">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-24">
        <SectionHeading
          index="05"
          eyebrow={reviews.eyebrow}
          title={reviews.title}
        />

        <ul className="grid border-t border-l border-line md:grid-cols-3">
          {reviews.items.map((item) => (
            <li
              key={item.id}
              className="flex flex-col justify-between gap-6 border-r border-b border-line p-6 sm:p-8"
            >
              <p className="text-sm leading-relaxed text-ink/85 sm:text-base">
                &ldquo;{item.quote}&rdquo;
              </p>

              <div className="border-t border-line pt-4">
                <p className="font-sans text-sm font-semibold text-ink">
                  {item.name}
                </p>
                <p className="mt-0.5 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted">
                  {item.role}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
