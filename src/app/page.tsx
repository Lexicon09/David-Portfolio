import { About } from "@/components/About";
import { CaseStudies } from "@/components/CaseStudies";
import { ChoreographyProvider } from "@/components/ChoreographyContext";
import { CuratedMedia } from "@/components/CuratedMedia";
// import { EditorialShowcase } from "@/components/EditorialShowcase";
import { Engagement } from "@/components/Engagement";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { InquiryForm } from "@/components/InquiryForm";
import { Metrics } from "@/components/Metrics";
import { ODLogo } from "@/components/ODLogo";
import { ProofBar } from "@/components/ProofBar";
import { Reviews } from "@/components/Reviews";
import { SplashScreen } from "@/components/SplashScreen";
import { Ventures } from "@/components/Ventures";
import { site } from "@/content/site";

function SocialIcon({ id }: { id: (typeof site.socials)[number]["id"] }) {
  switch (id) {
    case "x":
      return (
        <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
          <path d="M13.5 21v-8.2h2.75l.41-3.2H13.5V7.55c0-.93.26-1.56 1.59-1.56h1.7V3.13c-.3-.04-1.31-.13-2.49-.13-2.46 0-4.15 1.5-4.15 4.26V9.6H7.4v3.2h2.75V21h3.35z" />
        </svg>
      );
  }
}

export default function Home() {
  return (
    <ChoreographyProvider>
      <SplashScreen />
      <Header />
      <main>
        <Hero />
        <ProofBar />
        <Metrics />
        <About />
        <CaseStudies />
        <Engagement />
        <Ventures />
        <Reviews />
        <CuratedMedia />
        {/* <EditorialShowcase /> */}
        <InquiryForm />
      </main>
      <footer className="bg-canvas">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6 sm:py-12">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <a
                href="#top"
                aria-label={`${site.name} — back to top`}
                className="inline-flex items-center text-ink"
              >
                <ODLogo className="size-8 shrink-0" />
              </a>
              <span className="font-sans text-base font-semibold text-ink">
                {site.name}
              </span>
            </div>

            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-4">
              <a
                href={`mailto:${site.contactEmail}`}
                className="font-mono text-xs text-muted transition-colors hover:text-ink"
              >
                {site.contactEmail}
              </a>
              <ul className="flex items-center gap-1.5" aria-label="Social links">
                {site.socials.map((s) => (
                  <li key={s.id}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="inline-flex size-9 items-center justify-center rounded-none bg-surface text-ink/80 transition-colors hover:bg-ink hover:text-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                    >
                      <SocialIcon id={s.id} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted sm:flex-row sm:items-center">
            <span>
              © {site.copyrightYear} {site.name}. All rights reserved.
            </span>
            <div className="flex items-center gap-6">
              <a href="#contact" className="transition-colors hover:text-ink">
                Privacy Policy
              </a>
              <a href="#contact" className="transition-colors hover:text-ink">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </ChoreographyProvider>
  );
}
