import CTA from "@/components/CTASection";
import FAQs from "@/components/FAQs";
import ProjectsHero from "@/components/projects/Hero";
import JsonLd from "@/components/seo/JsonLd";
import { projects } from "@/data/data";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Projects",
  description:
    "Selected web design and development projects by Motiur Rahman — business websites, landing pages, WordPress builds and custom Next.js frontends.",
  path: "/projects",
});

const listJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: projects.map((project, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: absoluteUrl(`/projects/${project.slug}`),
    name: project.title,
  })),
};

export default function ProjectsPage() {
  return (
    <>
      <JsonLd data={listJsonLd} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Projects", path: "/projects" }])} />
      <ProjectsHero />
      <FAQs />
      <CTA />
    </>
  );
}
