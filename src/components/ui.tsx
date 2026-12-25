export function SectionHeading({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="mb-6 flex flex-col gap-2 sm:mb-8">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
        {eyebrow}
      </p>
      <h2 className="font-serif text-[clamp(1.75rem,1.2rem+2vw,2.5rem)] leading-tight">
        {title}
      </h2>
    </div>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}) {
  const base =
    "inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";
  const styles =
    variant === "primary"
      ? "bg-gold text-ink hover:bg-gold-soft"
      : "border border-paper/25 text-paper hover:border-gold hover:text-gold-soft";
  return (
    <a href={href} className={`${base} ${styles}`}>
      {children}
    </a>
  );
}
