import { projects, projectsIntro } from "@/data/projects";
import { ButtonLink } from "@/components/ui/Button";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Projects() {
  const [featured, ...rest] = projects;
  return (
    <section id="projects" aria-labelledby="projects-title" className="section-y relative border-t border-line bg-bg-2/50">
      <div className="container-x">
        <SectionHeading
          id="projects-title"
          label={projectsIntro.label}
          heading={projectsIntro.heading}
          subtitle={projectsIntro.subtitle}
          align="split"
        />
        <div className="mt-16 grid gap-5 md:grid-cols-2">
          <Reveal className="md:col-span-2">
            <ProjectCard project={featured} featured />
          </Reveal>
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.08}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12 flex justify-center">
          <ButtonLink href="/projects" variant="ghost">
            View all projects
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
