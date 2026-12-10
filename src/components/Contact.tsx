"use client";

import { useActionState } from "react";
import { Check, AlertCircle } from "lucide-react";
import Section from "@/components/Section";
import Arrow from "@/components/kinetic/Arrow";
import CopyEmail from "@/components/kinetic/CopyEmail";
import Magnetic from "@/components/kinetic/Magnetic";
import TextRoll from "@/components/kinetic/TextRoll";
import { submitContactForm, type ContactFormState } from "@/app/actions/contact";

const initialState: ContactFormState = {
  success: false,
  message: "",
};

const CHANNELS = [
  { label: "Email", value: "saralbjr@gmail.com", href: "mailto:saralbjr@gmail.com" },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/saralbjr",
    href: "https://linkedin.com/in/saralbjr",
    external: true,
  },
];

function FieldError({ id, errors }: { id: string; errors?: string[] }) {
  if (!errors?.length) return null;
  return (
    <p id={id} className="field-error">
      {errors[0]}
    </p>
  );
}

export default function Contact() {
  const [state, formAction, isPending] = useActionState(submitContactForm, initialState);
  const errors = state.errors ?? {};

  return (
    <Section
      id="contact"
      index="06"
      label="Contact"
      title={[
        "Let's connect and create",
        <>
          something <span key="c" className="serif">meaningful.</span>
        </>,
      ]}
      intro="I'm always interested in connecting with marketing professionals, technology enthusiasts, businesses, and people exploring digital marketing and AI. Whether it's SEO, marketing automation, paid advertising, content strategy, or emerging AI technologies — I'd be happy to talk."
    >
      {/* Closing: the whole line is one mailto link; letters react, the disc is magnetic */}
      <div className="reveal mb-16 md:mb-24">
        <a
          href="mailto:saralbjr@gmail.com"
          data-cursor="Write"
          className="circle-host flex flex-wrap items-center justify-between gap-x-8 gap-y-6"
        >
          <span className="t-mega kinetic block" aria-hidden>
            {Array.from("Let's talk").map((ch, i) => (
              <span key={i} className="ch">
                {ch === " " ? " " : ch}
              </span>
            ))}
            <span className="ch serif text-accent">.</span>
          </span>
          <span className="sr-only">Email me at saralbjr@gmail.com</span>
          <Magnetic strength={0.35}>
            <span className="circle-btn" style={{ ["--size" as string]: "clamp(76px, 9vw, 128px)" }}>
              <Arrow dir="ne" size="clamp(22px, 2.4vw, 34px)" stroke={1.25} />
            </span>
          </Magnetic>
        </a>
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
          <CopyEmail email="saralbjr@gmail.com" />
          <span className="t-label">or use the form below</span>
        </div>
      </div>

      <div className="grid gap-x-8 gap-y-14 lg:grid-cols-9">
        {/* Direct channels */}
        <div className="reveal lg:col-span-3">
          <p className="t-label">Reach me directly</p>
          <ul className="mt-4 border-b border-line">
            {CHANNELS.map((c) => (
              <li key={c.label} className="border-t border-line">
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center justify-between gap-4 py-4"
                >
                  <span>
                    <span className="t-label block">{c.label}</span>
                    <span className="mt-1 block text-[0.9375rem] text-ink transition-colors group-hover:text-accent">
                      {c.value}
                    </span>
                  </span>
                  <Arrow dir="ne" size="17px" className="text-ink-subtle group-hover:text-accent" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Form */}
        <form
          action={formAction}
          className="reveal relative lg:col-span-6"
          style={{ ["--i" as string]: 1 }}
          aria-describedby="contact-status"
        >
          {/* Honeypot — hidden from humans, catches bots */}
          <div className="pointer-events-none absolute h-0 w-0 overflow-hidden opacity-0" aria-hidden="true">
            <label htmlFor="honeypot">Do not fill this</label>
            <input id="honeypot" name="honeypot" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="field-label">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                className="input"
                placeholder="Your name"
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
              <FieldError id="name-error" errors={errors.name} />
            </div>

            <div>
              <label htmlFor="email" className="field-label">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                inputMode="email"
                className="input"
                placeholder="you@example.com"
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              <FieldError id="email-error" errors={errors.email} />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="message" className="field-label">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                className="input min-h-36"
                placeholder="What would you like to talk about?"
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={errors.message ? "message-error" : "message-hint"}
              />
              {errors.message ? (
                <FieldError id="message-error" errors={errors.message} />
              ) : (
                <p id="message-hint" className="field-hint">
                  At least 10 characters.
                </p>
              )}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-4">
            <button type="submit" disabled={isPending} className="btn btn-primary btn-sweep min-w-40">
              {isPending ? (
                <>
                  <span className="spinner" aria-hidden />
                  Sending…
                </>
              ) : (
                <>
                  <TextRoll text="Send message" />
                  <Arrow dir="e" size="15px" />
                </>
              )}
            </button>

            <div id="contact-status" role="status" aria-live="polite" className="min-h-6">
              {state.message && state.success && (
                <p className="enter flex items-center gap-2 text-sm text-ok">
                  <Check size={16} strokeWidth={2} aria-hidden />
                  {state.message}
                </p>
              )}
              {state.message && !state.success && (
                <p className="enter flex items-center gap-2 text-sm text-danger">
                  <AlertCircle size={16} strokeWidth={1.75} aria-hidden />
                  {state.message}
                </p>
              )}
            </div>
          </div>
        </form>
      </div>
    </Section>
  );
}
