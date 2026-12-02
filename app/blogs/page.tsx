import BlogHero from "@/components/blog/BlogHero";
import CTA from "@/components/CTASection";
import JsonLd from "@/components/seo/JsonLd";
import { blogs } from "@/data/blogs";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Blog",
  description:
    "Practical articles on web design, WordPress, React and Next.js by Motiur Rahman — guides written while learning and building real projects.",
  path: "/blogs",
});

const blogJsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: `${siteConfig.name} — Blog`,
  url: absoluteUrl("/blogs"),
  blogPost: blogs.map((blog) => ({
    "@type": "BlogPosting",
    headline: blog.title,
    url: absoluteUrl(`/blogs/${blog.slug}`),
    datePublished: blog.publishedAt,
  })),
};

export default function BlogsPage() {
  return (
    <>
      <JsonLd data={blogJsonLd} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Blog", path: "/blogs" }])} />
      <BlogHero />
      <CTA />
    </>
  );
}
