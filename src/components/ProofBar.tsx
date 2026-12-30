import { proof } from "@/content/site";

export function ProofBar() {
  // Repeat each half twice (10 items per half) so the -50% seamless loop
  // spans well past any desktop/ultrawide viewport with zero empty gap.
  const halfTrack = [...proof.logos, ...proof.logos];

  return (
    <section
      id="proof"
      aria-label="Trusted by"
      className="border-b border-line bg-canvas py-5"
    >
      <div className="relative mx-auto flex max-w-6xl items-center overflow-hidden px-5 sm:px-6">
        {/* Left-pinned overlay: scrolling logos pass underneath this label */}
        <div className="relative z-20 flex shrink-0 items-center bg-canvas py-1 pr-6 sm:pr-8">
          <span className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.22em] text-muted">
            Trusted By
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 -right-8 bottom-0 w-8 bg-gradient-to-r from-canvas to-transparent"
          />
        </div>

        {/* Continuous marquee track on the same line */}
        <div className="relative z-10 min-w-0 flex-1 overflow-hidden">
          <div className="animate-marquee-rtl flex w-max items-center">
            {[0, 1].map((dup) => (
              <ul
                key={dup}
                aria-hidden={dup === 1}
                className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14"
              >
                {halfTrack.map((partner, idx) => (
                  <li
                    key={`${dup}-${partner.name}-${idx}`}
                    className="flex shrink-0 items-center gap-2.5 select-none"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={partner.src}
                      alt={dup === 0 ? partner.name : ""}
                      loading="eager"
                      className="h-5 w-5 shrink-0 object-contain sm:h-6 sm:w-6"
                    />
                    <span className="font-mono text-xs font-normal uppercase tracking-[0.16em] whitespace-nowrap text-ink/75">
                      {partner.name}
                    </span>
                  </li>
                ))}
              </ul>
            ))}
          </div>

          {/* Right-edge soft fade */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-20 w-10 bg-gradient-to-l from-canvas to-transparent sm:w-14"
          />
        </div>
      </div>
    </section>
  );
}
