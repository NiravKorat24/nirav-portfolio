import Link from "next/link";
import { navItems } from "@/data/navigation";
import { personal } from "@/data/personal";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { BackToTop } from "./BackToTop";
import { CurrentYear } from "./CurrentYear";

export function Footer() {
  return (
    <footer className="relative border-t border-line">
      <div className="container-x py-14 md:py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_auto] md:items-start">
          <div>
            <Link href="/" className="font-display text-xl font-semibold tracking-[0.08em]">
              {personal.name.toUpperCase()}
              <span className="text-accent">.</span>
            </Link>
            <p className="mt-3 max-w-sm text-fg-2">{personal.taglineSecondary}</p>
            <SocialLinks className="mt-6" />
          </div>
          <nav aria-label="Footer">
            <p className="label-mono mb-4">Navigate</p>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-2 text-fg-2">
              {navItems.map((n) => (
                <li key={n.id}>
                  <Link href={n.id === "home" ? "/" : `/#${n.id}`} className="transition-colors hover:text-fg">
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/projects" className="transition-colors hover:text-fg">
                  All projects
                </Link>
              </li>
            </ul>
          </nav>
          <div className="md:justify-self-end">
            <BackToTop />
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear fallback={2026} /> {personal.name}. All rights reserved.
          </p>
          <p>{personal.taglinePrimary}</p>
        </div>
      </div>
    </footer>
  );
}
