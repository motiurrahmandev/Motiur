import { projects } from "@/data/data";
import ProjectCard from "../ui/projectCard";
import Section from "../ui/section";
import SectionHeader from "../ui/section-header";

/** /projects listing: page h1 + every project. */
function ProjectsHero() {
  return (
    <Section aria-labelledby="projects-title">
      <SectionHeader
        as="h1"
        id="projects-title"
        title="Selected work"
        description="Business websites, landing pages, WordPress builds and custom frontend experiences — each designed around a clear goal and built to perform on every device."
        descriptionClassName="max-w-3xl"
      />

      <div className="mt-10 divide-y-2 divide-muted border-b border-border md:mt-20">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} headingAs="h2" />
        ))}
      </div>
    </Section>
  );
}

export default ProjectsHero;
