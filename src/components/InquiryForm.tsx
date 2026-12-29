"use client";

import { useState, type FormEvent } from "react";
import { SectionHeading } from "@/components/ui";
import { site } from "@/content/site";

type FormValues = {
  name: string;
  companyName: string;
  email: string;
  message: string;
  website: string; // honeypot
};

type FormErrors = Partial<Record<"name" | "companyName" | "email" | "message", string>>;

const initialValues: FormValues = {
  name: "",
  companyName: "",
  email: "",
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
    if (!v.companyName.trim()) next.companyName = "Please enter your company name.";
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
    "min-h-11 w-full rounded-lg border border-line bg-ink px-3.5 py-2.5 text-sm text-paper placeholder:text-muted/60 focus:border-gold focus:outline-none";

  return (
    <section id="contact" className="border-t border-line bg-panel">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-14">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-12">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Start a conversation."
            />
            <p className="-mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">
              Share what you&apos;re building or raising, and {site.name} will
              follow up directly.
            </p>
          </div>

          <div className="rounded-xl border border-line bg-ink p-5 sm:p-6">
            {submitted ? (
              <div className="space-y-4 py-4">
                <p className="font-serif text-xl text-gold-soft">
                  Inquiry received
                </p>
                <p className="text-sm leading-relaxed text-muted">
                  Thanks for reaching out. Your message has been validated. You
                  can also reach {site.name} directly at{" "}
                  <a
                    href={`mailto:${site.contactEmail}`}
                    className="text-gold-soft underline underline-offset-4 hover:text-gold"
                  >
                    {site.contactEmail}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="inline-flex min-h-11 items-center rounded-full border border-gold/60 px-5 text-sm font-semibold text-gold-soft transition-colors hover:bg-gold hover:text-ink"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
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

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted"
                    >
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
                    <label
                      htmlFor="inquiry-company"
                      className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted"
                    >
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

                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted"
                  >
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
                  <label
                    htmlFor="inquiry-message"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted"
                  >
                    Message
                  </label>
                  <textarea
                    id="inquiry-message"
                    name="message"
                    rows={4}
                    placeholder="What are you working on, and how can we help?"
                    value={values.message}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, message: e.target.value }))
                    }
                    aria-invalid={Boolean(errors.message)}
                    className={inputClass}
                  />
                  {errors.message ? (
                    <p className="mt-1 text-xs text-red-400">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-gold px-6 text-sm font-semibold text-ink transition-colors hover:bg-gold-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:w-auto"
                >
                  Send Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
