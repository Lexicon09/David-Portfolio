type LogoProps = {
  className?: string;
  title?: string;
};

/**
 * Geometric "OD" monogram for Ogunsami David.
 * Outer ring with a top-right vertical cutout and a centered dot.
 */
export function ODLogo({ className, title = "Ogunsami David" }: LogoProps) {
  return (
    <svg
      viewBox="-4 -4 208 208"
      className={className}
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="currentColor"
        d="M141 8.79V43.27A70 70 0 1 0 170 100V28.59A100 100 0 1 1 141 8.79Z"
      />
      <circle fill="currentColor" cx="100" cy="100" r="30" />
    </svg>
  );
}
