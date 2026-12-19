"use client";

import { useRef, useState } from "react";
import { CircleAlert, CircleCheck, LoaderCircle, Mail, Send } from "lucide-react";
import { contactEndpoint, validateContact, type ContactErrors, type ContactValues } from "@/lib/contact";
import { social } from "@/data/social";
import { cn } from "@/lib/utils";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "mailto" }
  | { kind: "error"; message: string };

const empty: ContactValues = { name: "", email: "", subject: "", message: "" };

export function ContactForm() {
  const [values, setValues] = useState<ContactValues>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactValues, boolean>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const startedAt = useRef<number>(0);
  const formRef = useRef<HTMLFormElement>(null);

  const mode: "endpoint" | "mailto" | "none" = contactEndpoint ? "endpoint" : social.email ? "mailto" : "none";

  const update = (field: keyof ContactValues) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!startedAt.current) startedAt.current = Date.now();
    const next = { ...values, [field]: e.target.value };
    setValues(next);
    if (touched[field]) setErrors(validateContact(next));
  };

  const blur = (field: keyof ContactValues) => () => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validateContact(values));
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs = validateContact(values);
    setErrors(errs);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    // Spam protection: hidden honeypot field + a minimum time spent filling the form.
    const honeypot = (formRef.current?.elements.namedItem("company") as HTMLInputElement | null)?.value;
    const tooFast = startedAt.current && Date.now() - startedAt.current < 2500;
    if (honeypot || tooFast) {
      setStatus({ kind: "error", message: "That was very fast. Please take a moment and try again." });
      return;
    }

    if (mode === "none") {
      setStatus({
        kind: "error",
        message: "The contact form isn't connected yet. Please reach out through GitHub for now.",
      });
      return;
    }

    if (mode === "mailto") {
      const body = `${values.message}\n\n— ${values.name} (${values.email})`;
      const href = `mailto:${social.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = href;
      setStatus({ kind: "mailto" });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch(contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...values,
          _subject: `Portfolio: ${values.subject}`,
          _replyto: values.email,
          _template: "table",
          _captcha: "false",
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: boolean | string; message?: string };
      // FormSubmit answers 200 with success "false" when the form still needs activation.
      if (!res.ok || data.success === false || data.success === "false") throw new Error(data.message ?? String(res.status));
      setStatus({ kind: "sent" });
      setValues(empty);
      setTouched({});
      startedAt.current = 0;
    } catch {
      setStatus({
        kind: "error",
        message: social.email
          ? `Your message couldn't be sent. Please try again or email ${social.email} directly.`
          : "Your message couldn't be sent. Please try again in a moment.",
      });
    }
  };

  const field = (name: keyof ContactValues, extra?: string) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    onChange: update(name),
    onBlur: blur(name),
    "aria-invalid": Boolean(touched[name] && errors[name]),
    "aria-describedby": touched[name] && errors[name] ? `contact-${name}-error` : undefined,
    className: cn(
      "peer w-full rounded-xl border bg-white/[0.02] px-4 py-3.5 text-[15px] text-fg placeholder:text-muted/70 transition-colors duration-300 focus:bg-white/[0.04] focus:outline-none focus-visible:outline-none",
      touched[name] && errors[name] ? "border-red-400/60 focus:border-red-400" : "border-line focus:border-accent/70",
      extra,
    ),
  });

  const err = (name: keyof ContactValues) =>
    touched[name] && errors[name] ? (
      <p id={`contact-${name}-error`} className="mt-2 flex items-center gap-1.5 text-[13px] text-red-300">
        <CircleAlert size={13} aria-hidden />
        {errors[name]}
      </p>
    ) : null;

  const labelCls = "label-mono mb-2 block text-[11px]";
  const sending = status.kind === "sending";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="surface rounded-[var(--radius-lg)] p-6 sm:p-8" aria-describedby="contact-mode">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelCls}>
            Name
          </label>
          <input {...field("name")} type="text" autoComplete="name" placeholder="Your name" required />
          {err("name")}
        </div>
        <div>
          <label htmlFor="contact-email" className={labelCls}>
            Email
          </label>
          <input {...field("email")} type="email" autoComplete="email" inputMode="email" placeholder="you@example.com" required />
          {err("email")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-subject" className={labelCls}>
            Subject
          </label>
          <input {...field("subject")} type="text" placeholder="What's it about?" required />
          {err("subject")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className={labelCls}>
            Message
          </label>
          <textarea {...field("message", "resize-y")} rows={5} placeholder="Tell me a little about your idea…" required />
          {err("message")}
        </div>
        {/* Honeypot: hidden from people and assistive tech, often filled by bots. */}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="contact-company">Company</label>
          <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="contact-mode" className="flex items-center gap-2 text-[13px] text-muted">
          {mode === "endpoint" ? (
            <>
              <Send size={13} aria-hidden /> Goes straight to my inbox.
            </>
          ) : mode === "mailto" ? (
            <>
              <Mail size={13} aria-hidden /> Opens a pre-filled draft in your email app.
            </>
          ) : (
            <span className="placeholder-text">Form not connected yet. See README → Contact form.</span>
          )}
        </p>
        <button
          type="submit"
          disabled={sending}
          className="inline-flex h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-fg px-6 text-[15px] font-medium text-bg transition-shadow duration-300 hover:shadow-[0_0_0_6px_rgba(139,124,255,0.16)] disabled:opacity-60"
        >
          {sending ? (
            <>
              <LoaderCircle size={16} className="animate-spin" aria-hidden /> Sending…
            </>
          ) : (
            <>
              Send Message <Send size={15} aria-hidden />
            </>
          )}
        </button>
      </div>

      <div aria-live="polite" role="status" className="empty:hidden">
        {status.kind === "sent" && (
          <p className="mt-5 flex items-start gap-2 rounded-xl border border-emerald-300/20 bg-emerald-400/10 p-4 text-sm text-emerald-200">
            <CircleCheck size={16} className="mt-0.5 shrink-0" aria-hidden /> Thanks! Your message was sent. I&apos;ll get back to you soon.
          </p>
        )}
        {status.kind === "mailto" && (
          <p className="mt-5 flex items-start gap-2 rounded-xl border border-accent-2/20 bg-accent-2/10 p-4 text-sm text-accent-2">
            <Mail size={16} className="mt-0.5 shrink-0" aria-hidden /> Your email app should open with the message ready.
            Press send there to deliver it. Nothing has been sent yet.
          </p>
        )}
        {status.kind === "error" && (
          <p className="mt-5 flex items-start gap-2 rounded-xl border border-red-300/20 bg-red-400/10 p-4 text-sm text-red-200">
            <CircleAlert size={16} className="mt-0.5 shrink-0" aria-hidden /> {status.message}
          </p>
        )}
      </div>
    </form>
  );
}
