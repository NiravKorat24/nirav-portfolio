export type ContactValues = { name: string; email: string; subject: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(v: ContactValues): ContactErrors {
  const e: ContactErrors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  else if (v.name.length > 80) e.name = "Name is too long.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.subject.trim().length < 3) e.subject = "Please add a short subject.";
  else if (v.subject.length > 120) e.subject = "Subject is too long (max 120 characters).";
  if (v.message.trim().length < 20) e.message = "Please write at least 20 characters.";
  else if (v.message.length > 4000) e.message = "Message is too long (max 4000 characters).";
  return e;
}

import { social } from "@/data/social";

/**
 * Form backend. Set NEXT_PUBLIC_CONTACT_ENDPOINT to any service that accepts a JSON POST
 * (for example a Formspree form URL). Without it, the form falls back to opening an email draft.
 */
/**
 * Where form messages go:
 *  1. NEXT_PUBLIC_CONTACT_ENDPOINT, if set (e.g. a Formspree form URL).
 *  2. Otherwise FormSubmit (formsubmit.co), which emails messages to social.email for free with no account.
 *     The very first message triggers a one-time "Activate form" email to that inbox; click it once.
 */
export const contactEndpoint =
  process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ||
  (social.email ? `https://formsubmit.co/ajax/${encodeURIComponent(social.email)}` : "");
