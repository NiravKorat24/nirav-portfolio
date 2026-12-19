/**
 * Social links and contact channels.
 *
 * Any value left as an empty string is treated as "not configured yet":
 * the link is hidden or shown as disabled instead of pointing somewhere invented.
 *
 * PLACEHOLDERS to fill in:
 *   email      e.g. "you@example.com"
 *   linkedin   e.g. "https://www.linkedin.com/in/your-handle"
 *   instagram  e.g. "https://www.instagram.com/your-handle"
 */
export const social = {
  email: "",
  github: "https://github.com/NiravKorat24",
  linkedin: "",
  instagram: "",
};

export type SocialKey = keyof typeof social;

export const socialLinks: { key: SocialKey; label: string; href: string }[] = [
  { key: "github", label: "GitHub", href: social.github },
  { key: "linkedin", label: "LinkedIn", href: social.linkedin },
  { key: "instagram", label: "Instagram", href: social.instagram },
  { key: "email", label: "Email", href: social.email ? `mailto:${social.email}` : "" },
];

export const isConfigured = (href: string) => href.trim().length > 0;
