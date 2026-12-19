export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export const absoluteUrl = (base: string, path = "/") =>
  new URL(path, base.endsWith("/") ? base : `${base}/`).toString();
