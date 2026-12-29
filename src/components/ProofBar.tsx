import { proof } from "@/content/site";

export function ProofBar() {
  return (
    <section
      id="proof"
      aria-label="Track record"
      className="border-y border-line bg-panel"
    >
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6 sm:py-12">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-4">
          {proof.metrics.map((m) => (
            <div key={m.label} className="flex flex-col-reverse justify-end gap-1">
              <dt className="text-sm leading-snug text-muted">{m.label}</dt>
              <dd className="font-serif text-[clamp(2rem,1.5rem+2vw,2.75rem)] leading-none text-gold-soft">
                {m.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-10">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-muted">
            Investors &amp; partners
          </p>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {proof.logos.map((partner) => (
              <li
                key={partner.name}
                className="flex h-16 items-center gap-3 rounded-lg border border-line bg-ink/70 px-3.5 py-2.5"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={partner.src}
                  alt={partner.name}
                  loading="lazy"
                  className="h-9 w-9 shrink-0 rounded-md object-contain"
                />
                <span className="truncate text-xs font-medium tracking-wide text-paper/90">
                  {partner.name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
