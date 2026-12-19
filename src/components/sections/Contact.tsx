import { Mail } from "lucide-react";
import { contact } from "@/data/personal";
import { social } from "@/data/social";
import { ButtonLink } from "@/components/ui/Button";
import { ContactForm } from "@/components/ui/ContactForm";
import { LinkedinIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";
import { SocialLinks } from "@/components/ui/SocialLinks";

function Unavailable({ children }: { children: React.ReactNode }) {
  return (
    <span
      title="Add this link in src/data/social.ts"
      className="inline-flex h-12 cursor-not-allowed items-center gap-2 rounded-full border border-dashed border-line-strong px-6 text-[15px] text-muted"
    >
      {children}
    </span>
  );
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section-y relative overflow-hidden border-t border-line">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute bottom-[-40%] left-1/2 h-[80vmax] w-[80vmax] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,124,255,0.14),transparent_55%)]" />
      </div>
      <div className="container-x grid gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <Reveal>
            <p className="label-mono mb-6 flex items-center gap-3">
              <span aria-hidden className="inline-block h-px w-8 bg-accent/70" />
              {contact.label}
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="contact-title" className="text-section max-w-[14ch] text-balance">
              Have an idea? <span className="gradient-text">Let&apos;s build something meaningful.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[48ch] text-lg text-fg-2">{contact.description}</p>
          </Reveal>
          <Reveal delay={0.15} className="mt-10 flex flex-wrap gap-3">
            {social.email ? (
              <ButtonLink href={`mailto:${social.email}`} icon={<Mail size={16} strokeWidth={1.8} />}>
                Send an Email
              </ButtonLink>
            ) : (
              <Unavailable>
                <Mail size={16} aria-hidden /> Send an Email <span className="placeholder-text text-xs">(email not added)</span>
              </Unavailable>
            )}
            {social.linkedin ? (
              <ButtonLink href={social.linkedin} variant="ghost" icon={<LinkedinIcon size={16} />}>
                Connect on LinkedIn
              </ButtonLink>
            ) : (
              <Unavailable>
                <LinkedinIcon size={16} /> Connect on LinkedIn <span className="placeholder-text text-xs">(link not added)</span>
              </Unavailable>
            )}
          </Reveal>
          <Reveal delay={0.2} className="mt-12">
            <p className="label-mono mb-4 text-[11px]">Elsewhere</p>
            <SocialLinks />
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
