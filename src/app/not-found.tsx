import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container-x grid min-h-[80svh] place-content-center pt-[var(--nav-h)] text-center">
      <p className="label-mono">Error / 404</p>
      <h1 className="text-hero mt-6">Lost in the dimension.</h1>
      <p className="mx-auto mt-6 max-w-[40ch] text-fg-2">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <div className="mt-10 flex justify-center gap-3">
        <ButtonLink href="/">Back home</ButtonLink>
        <ButtonLink href="/projects" variant="ghost">
          See projects
        </ButtonLink>
      </div>
    </section>
  );
}
