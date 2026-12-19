import { Mail } from "lucide-react";
import { socialLinks, isConfigured, type SocialKey } from "@/data/social";
import { cn } from "@/lib/utils";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "./BrandIcons";

const icons: Record<SocialKey, React.ComponentType<{ size?: number }>> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  instagram: InstagramIcon,
  email: ({ size }) => <Mail size={size} strokeWidth={1.7} aria-hidden />,
};

/**
 * Icon row of social links. Links that are not configured yet in src/data/social.ts are
 * rendered as disabled items (never pointing to an invented URL).
 */
export function SocialLinks({ className, size = 18 }: { className?: string; size?: number }) {
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {socialLinks.map(({ key, label, href }) => {
        const Icon = icons[key];
        const ready = isConfigured(href);
        const cls =
          "grid h-10 w-10 place-items-center rounded-full border border-line text-fg-2 transition-colors duration-300";
        return (
          <li key={key}>
            {ready ? (
              <a
                href={href}
                aria-label={label}
                className={cn(cls, "hover:border-line-strong hover:bg-white/[0.05] hover:text-fg")}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <Icon size={size} />
              </a>
            ) : (
              <span
                role="img"
                aria-label={`${label} (link not added yet)`}
                title={`${label}: add your link in src/data/social.ts`}
                className={cn(cls, "cursor-not-allowed border-dashed opacity-40")}
              >
                <Icon size={size} />
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
