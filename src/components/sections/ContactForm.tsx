"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { contactPage } from "@/content/contact";
import { contactFormConfigured, submitContactForm, type ContactPayload } from "@/lib/api/contact";

type Status = "idle" | "sending" | "success" | "error" | "not-configured";

const inputClass =
  "mt-1.5 block w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-ink shadow-sm placeholder:text-slate-400 focus:border-brand-500 focus:outline-2 focus:outline-offset-0 focus:outline-brand-200";

function Field({ id, label, optional, children }: { id: string; label: string; optional?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label} {optional && <span className="font-normal text-muted">(optional)</span>}
      </label>
      {children}
    </div>
  );
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();

    // Honeypot: real visitors never see or fill this field.
    if (value("website_url")) {
      setStatus("success");
      return;
    }

    const payload: ContactPayload = {
      name: value("name"),
      email: value("email"),
      company: value("company"),
      phone: value("phone"),
      interest: value("interest"),
      message: value("message"),
    };

    setStatus("sending");
    const result = await submitContactForm(payload);
    if (result.ok) {
      form.reset();
      setStatus("success");
    } else {
      setStatus(result.reason === "not-configured" ? "not-configured" : "error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-2xl border border-accent-200 bg-accent-50 p-8 text-center">
        <h3 className="font-display text-xl font-semibold text-ink">Thanks, your message has been sent.</h3>
        <p className="mt-2 text-muted">We&apos;ll get back to you to arrange a call.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 font-semibold text-brand-700 underline">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative space-y-5" aria-describedby="contact-form-status">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Your name">
          <input id="name" name="name" type="text" required autoComplete="name" className={inputClass} />
        </Field>
        <Field id="email" label="Work email">
          <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} />
        </Field>
        <Field id="company" label="Company" optional>
          <input id="company" name="company" type="text" autoComplete="organization" className={inputClass} />
        </Field>
        <Field id="phone" label="Phone / WhatsApp" optional>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={inputClass} />
        </Field>
      </div>

      <Field id="interest" label="What are you interested in?">
        <select id="interest" name="interest" required defaultValue="" className={inputClass}>
          <option value="" disabled>
            Choose one
          </option>
          {contactPage.interests.map((interest) => (
            <option key={interest} value={interest}>
              {interest}
            </option>
          ))}
        </select>
      </Field>

      <Field id="message" label="What would you like to automate or build?">
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="E.g. we take orders on WhatsApp and retype them into our billing software every day."
          className={inputClass}
        />
      </Field>

      {/* Honeypot (hidden from people and assistive tech) */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website_url">Leave this field empty</label>
        <input id="website_url" name="website_url" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex gap-3">
        <input id="consent" name="consent" type="checkbox" required className="mt-1 h-4 w-4 shrink-0 rounded border-line accent-brand-600" />
        <label htmlFor="consent" className="text-sm text-muted">
          I agree that you may use these details to reply to my enquiry, as described in the{" "}
          <Link href="/privacy-policy" className="font-medium text-brand-700 underline">
            Privacy Policy
          </Link>
          .
        </label>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-brand-600 px-6 font-semibold text-white shadow-sm hover:bg-brand-700 disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>

      <div id="contact-form-status" role="status" aria-live="polite" className="text-sm">
        {status === "error" && (
          <p className="rounded-lg bg-red-50 p-3 text-red-800">
            Sorry, your message couldn&apos;t be sent. Please try again, or reach us on WhatsApp or email.
          </p>
        )}
        {status === "not-configured" && (
          <p className="rounded-lg bg-amber-50 p-3 text-amber-900">
            The contact form isn&apos;t connected yet. Please reach us on WhatsApp or by email for now.
          </p>
        )}
        {!contactFormConfigured && status === "idle" && process.env.NODE_ENV !== "production" && (
          <p className="rounded-lg bg-amber-50 p-3 text-amber-900">
            TODO (dev only): set NEXT_PUBLIC_CONTACT_FORM_ENDPOINT in .env.local to enable this form.
          </p>
        )}
      </div>
    </form>
  );
}
