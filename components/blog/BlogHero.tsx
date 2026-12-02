import { blogs } from "@/data/blogs";
import BlogCard from "../ui/blog-card";
import Reveal from "../ui/reveal";
import Section from "../ui/section";
import SectionHeader from "../ui/section-header";

/** /blogs listing: page h1 + all articles. */
function BlogHero() {
  return (
    <Section aria-labelledby="blogs-title">
      <SectionHeader
        as="h1"
        id="blogs-title"
        title="Articles & notes"
        description="Practical guides on web design, WordPress, React and Next.js — written while learning and building real projects."
        descriptionClassName="max-w-3xl"
      />

      <Reveal stagger={0.1} className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {blogs.map((blog) => (
          <BlogCard key={blog.id} blog={blog} headingAs="h2" />
        ))}
      </Reveal>
    </Section>
  );
}

export default BlogHero;
