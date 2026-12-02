import BlogContent from "@/components/blog/BlogContent";
import Container from "@/components/Container";
import CTA from "@/components/CTASection";
import JsonLd from "@/components/seo/JsonLd";
import Eyebrow from "@/components/ui/eyebrow";
import InfoList from "@/components/ui/info-list";
import Reveal from "@/components/ui/reveal";
import Tag from "@/components/ui/tag";
import { blogs } from "@/data/blogs";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { ArrowLeft, ArrowUpRight, Clock3 } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const getBlog = (slug: string) => blogs.find((item) => item.slug === slug);

// Pre-render every article at build time; unknown slugs return a real 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return blogs.map((blog) => ({ slug: blog.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blogs/[slug]">): Promise<Metadata> {
  const blog = getBlog((await params).slug);
  if (!blog) return {};

  return pageMetadata({
    title: blog.title,
    description: blog.description,
    path: `/blogs/${blog.slug}`,
    image: blog.image,
    type: "article",
    publishedTime: blog.publishedAt,
    tags: blog.tags,
  });
}

const formatDate = (date: string) =>
  new Date(`${date}T12:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

export default async function BlogDetailsPage({ params }: PageProps<"/blogs/[slug]">) {
  const { slug } = await params;
  const blog = getBlog(slug);
  if (!blog) notFound();

  const relatedBlogs = blogs.filter((item) => item.slug !== slug).slice(0, 2);
  const publishedDate = formatDate(blog.publishedAt);
  const url = absoluteUrl(`/blogs/${blog.slug}`);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.description,
    image: [blog.image],
    datePublished: blog.publishedAt,
    dateModified: blog.publishedAt,
    keywords: blog.tags.join(", "),
    articleSection: blog.category,
    mainEntityOfPage: url,
    url,
    author: { "@id": absoluteUrl("/#person") },
    publisher: { "@id": absoluteUrl("/#person") },
  };

  const details = [
    { label: "Category", value: blog.category },
    { label: "Reading time", value: blog.readingTime },
    { label: "Published", value: <time dateTime={blog.publishedAt}>{publishedDate}</time> },
  ];

  return (
    <>
      <JsonLd data={articleJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blogs" },
          { name: blog.title, path: `/blogs/${blog.slug}` },
        ])}
      />

      <article className="py-10 sm:py-20">
        <Container>
          {/* Hero */}
          <Reveal immediate stagger={0.12} as="header">
            <nav aria-label="Breadcrumb">
              <Link
                href="/blogs"
                className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
              >
                <ArrowLeft size={16} aria-hidden />
                Back to articles
              </Link>
            </nav>

            <div className="mt-12 grid gap-10 md:mt-20 md:grid-cols-[1fr_250px] md:items-end">
              <div>
                <Eyebrow className="mb-6 flex-wrap">
                  <span>{blog.category}</span>
                  <span className="text-accent">/</span>
                  <time dateTime={blog.publishedAt}>{publishedDate}</time>
                </Eyebrow>

                <h1 className="max-w-4xl text-4xl font-bold leading-[0.98] tracking-tight sm:text-7xl md:text-8xl">
                  {blog.title}
                  <span className="text-accent">.</span>
                </h1>

                <p className="mt-7 max-w-2xl text-base leading-8 text-muted sm:text-lg">{blog.description}</p>

                <p className="mt-6 inline-flex items-center gap-2 text-sm text-muted">
                  <Clock3 size={15} aria-hidden />
                  {blog.readingTime}
                </p>
              </div>

              <InfoList
                items={details}
                className="border-t border-border pt-5 md:border-l md:border-t-0 md:pl-6"
              />
            </div>
          </Reveal>

          {/* Cover image (LCP candidate → priority) */}
          <Reveal immediate delay={0.3} className="relative mt-12 aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-foreground/[0.03] sm:mt-16">
            <Image
              src={blog.image}
              alt={blog.title}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1248px"
              className="object-cover"
            />
          </Reveal>

          <div className="mt-16 grid gap-12 lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-20">
            <div className="min-w-0">
              <Reveal>
                <BlogContent content={blog.content} />
              </Reveal>

              <Reveal className="mt-12 border-t border-border pt-7">
                <Eyebrow className="mb-4 text-accent">Topics covered</Eyebrow>
                <ul className="flex flex-wrap gap-2">
                  {blog.tags.map((tag) => (
                    <li key={tag}>
                      <Tag className="px-4 py-2">{tag}</Tag>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <aside className="space-y-10 lg:sticky lg:top-24 lg:self-start">
              <Reveal>
                <Eyebrow className="text-accent">Article details</Eyebrow>
                <InfoList items={details} layout="inline" className="mt-5 border-y border-border py-5" />
              </Reveal>

              <Reveal>
                <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-accent">Read next</h2>
                <ul className="mt-5 space-y-5">
                  {relatedBlogs.map((item) => (
                    <li key={item.id}>
                      <Link href={`/blogs/${item.slug}`} className="group block border-b border-border pb-5">
                        <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-xl bg-foreground/[0.03]">
                          <Image
                            src={item.image}
                            alt=""
                            fill
                            sizes="(max-width: 1024px) 100vw, 240px"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <p className="text-xs uppercase tracking-wider text-muted">{item.category}</p>
                        <h3 className="mt-2 font-medium leading-6 transition-colors group-hover:text-accent">
                          {item.title}
                        </h3>
                        <span className="mt-3 inline-flex items-center gap-1 text-xs text-muted">
                          Read article
                          <ArrowUpRight size={13} aria-hidden />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </aside>
          </div>

          <CTA
            withContainer={false}
            tone="inverted"
            className="mt-20"
            eyebrow="Keep exploring"
            title={
              <>
                Keep learning.
                <br />
                Keep <span className="text-accent">building.</span>
              </>
            }
            description="Explore more practical guides and build your skills one project at a time."
            button={{ href: "/blogs", label: "All articles" }}
            footnote={`${blog.category} · Learning resources`}
          />
        </Container>
      </article>
    </>
  );
}
