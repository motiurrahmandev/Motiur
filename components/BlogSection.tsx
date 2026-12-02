import { blogs } from "@/data/blogs";
import BlogCard from "./ui/blog-card";
import Reveal from "./ui/reveal";
import Section from "./ui/section";
import SectionHeader from "./ui/section-header";

/** Home page: latest three articles. */
function BlogSection() {
  const featuredBlogs = blogs.slice(0, 3);

  return (
    <Section aria-labelledby="blog-title">
      <SectionHeader
        id="blog-title"
        title={
          <>
            Things I&apos;m
            <br /> learning &amp; building.
          </>
        }
        action={{ href: "/blogs", label: "View all", ariaLabel: "View all articles" }}
        className="pb-10"
      />

      <Reveal stagger={0.12} className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {featuredBlogs.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </Reveal>
    </Section>
  );
}

export default BlogSection;
