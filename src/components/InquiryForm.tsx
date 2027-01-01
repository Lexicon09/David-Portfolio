"use client";

import { useState, type FormEvent } from "react";
import { RevealButton, ScrollReveal, SectionHeading } from "@/components/ui";
import { site } from "@/content/site";

type FocusOption =
  | "Scaling Revenue"
  | "Raising Capital"
  | "Advisory"
  | "Other";

type FormValues = {
  name: string;
  companyName: string;
  email: string;
  focus: FocusOption;
  message: string;
  website: string; // honeypot
};

type FormErrors = Partial<
  Record<"name" | "companyName" | "email" | "message", string>
>;

const FOCUS_OPTIONS: FocusOption[] = [
  "Scaling Revenue",
  "Raising Capital",
  "Advisory",
  "Other",
];

const initialValues: FormValues = {
  name: "",
  companyName: "",
  email: "",
  focus: "Scaling Revenue",
  message: "",
  website: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function InquiryForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(v: FormValues): FormErrors {
    const next: FormErrors = {};
    if (!v.name.trim()) next.name = "Please enter your name.";
    if (!v.companyName.trim()) {
      next.companyName = "Please enter your company name.";
    }
    if (!v.email.trim()) {
      next.email = "Please enter your email.";
    } else if (!emailPattern.test(v.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!v.message.trim()) next.message = "Please enter a short message.";
    return next;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (values.website.trim()) {
      setSubmitted(true);
      return;
    }
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
    setValues(initialValues);
  }

  const inputClass =
    "min-h-11 w-full rounded-none border-0 bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 transition-colors focus:ring-1 focus:ring-ink/30 focus:outline-none";
  const labelClass =
    "mb-1.5 block font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted";

  return (
    <section id="contact" className="border-b border-line bg-canvas">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Contact"
              title="Start a conversation."
            />
            <p className="-mt-4 max-w-md text-base leading-relaxed text-muted">
              Share what you&apos;re building or raising, and {site.name} will
              follow up directly.
            </p>
            <div className="mt-8">
              <a
                href={site.ctas.bookCall.href}
                className="inline-flex min-h-11 items-center gap-2 border border-line-strong bg-surface px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <span>Book a call</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal
            delay={0.1}
            className="rounded-none border border-line bg-surface/50 p-6 sm:p-8"
          >
            {submitted ? (
              <div className="space-y-4 py-4">
                <p className="font-sans text-xl font-semibold text-ink">
                  Inquiry received
                </p>
                <p className="text-sm leading-relaxed text-muted">
                  Thanks for reaching out. Your message has been validated. You
                  can also reach {site.name} directly at{" "}
                  <a
                    href={`mailto:${site.contactEmail}`}
                    className="font-medium text-ink underline underline-offset-4"
                  >
                    {site.contactEmail}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="inline-flex h-9 items-center rounded-none border-0 bg-ink px-5 text-xs font-medium text-canvas transition-colors hover:bg-neutral-200"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-7">
                {/* Honeypot field for basic spam protection */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.website}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, website: e.target.value }))
                    }
                  />
                </div>

                <div className="grid gap-7 sm:grid-cols-2 sm:gap-8">
                  <div>
                    <label htmlFor="inquiry-name" className={labelClass}>
                      Name
                    </label>
                    <input
                      id="inquiry-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      value={values.name}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, name: e.target.value }))
                      }
                      aria-invalid={Boolean(errors.name)}
                      className={inputClass}
                    />
                    {errors.name ? (
                      <p className="mt-1 text-xs text-red-400">{errors.name}</p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="inquiry-company" className={labelClass}>
                      Company Name
                    </label>
                    <input
                      id="inquiry-company"
                      name="companyName"
                      type="text"
                      autoComplete="organization"
                      placeholder="Your company"
                      value={values.companyName}
                      onChange={(e) =>
                        setValues((prev) => ({
                          ...prev,
                          companyName: e.target.value,
                        }))
                      }
                      aria-invalid={Boolean(errors.companyName)}
                      className={inputClass}
                    />
                    {errors.companyName ? (
                      <p className="mt-1 text-xs text-red-400">
                        {errors.companyName}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="grid gap-7 sm:grid-cols-2 sm:gap-8">
                  <div>
                    <label htmlFor="inquiry-email" className={labelClass}>
                      Email
                    </label>
                    <input
                      id="inquiry-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      value={values.email}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, email: e.target.value }))
                      }
                      aria-invalid={Boolean(errors.email)}
                      className={inputClass}
                    />
                    {errors.email ? (
                      <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="inquiry-focus" className={labelClass}>
                      What are you focused on?
                    </label>
                    <div className="relative">
                      <select
                        id="inquiry-focus"
                        name="focus"
                        value={values.focus}
                        onChange={(e) =>
                          setValues((prev) => ({
                            ...prev,
                            focus: e.target.value as FocusOption,
                          }))
                        }
                        className={`${inputClass} appearance-none pr-10`}
                      >
                        {FOCUS_OPTIONS.map((option) => (
                          <option
                            key={option}
                            value={option}
                            className="bg-surface text-ink"
                          >
                            {option}
                          </option>
                        ))}
                      </select>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center font-mono text-xs text-muted"
                      >
                        ▾
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="inquiry-message" className={labelClass}>
                    Message
                  </label>
                  <textarea
                    id="inquiry-message"
                    name="message"
                    rows={4}
                    placeholder="What are you working on, and how can we help?"
                    value={values.message}
                    onChange={(e) =>
                      setValues((prev) => ({
                        ...prev,
                        message: e.target.value,
                      }))
                    }
                    aria-invalid={Boolean(errors.message)}
                    className={`${inputClass} resize-y`}
                  />
                  {errors.message ? (
                    <p className="mt-1 text-xs text-red-400">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <RevealButton type="submit" className="w-full sm:w-auto">
                  Send message
                </RevealButton>
              </form>
            )}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
