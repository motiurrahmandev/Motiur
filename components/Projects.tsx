import { projects } from "@/data/data";
import ProjectCard from "./ui/projectCard";
import Section from "./ui/section";
import SectionHeader from "./ui/section-header";

/** Home page: featured projects. */
function Projects() {
  const featuredProjects = projects.slice(0, 4);

  return (
    <Section aria-labelledby="work-title">
      <SectionHeader
        id="work-title"
        title="Selected work"
        action={{ href: "/projects", label: "View all", ariaLabel: "View all projects" }}
        className="border-b border-border pb-10"
      />

      <div className="divide-y-2 divide-muted">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} headingAs="h3" />
        ))}
      </div>
    </Section>
  );
}

export default Projects;
