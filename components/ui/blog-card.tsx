import type { Blog } from "@/data/blogs";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type BlogCardProps = {
  blog: Blog;
  headingAs?: "h2" | "h3";
};

/**
 * One link per card (the previous version nested a <Link> button inside a
 * <Link>, which is invalid HTML and causes hydration errors).
 */
function BlogCard({ blog, headingAs: HeadingTag = "h3" }: BlogCardProps) {
  return (
    <article className="group h-full rounded-lg border border-neutral-400/30 bg-background transition-colors duration-300 hover:border-foreground/40">
      <Link href={`/blogs/${blog.slug}`} className="flex h-full flex-col">
        <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
          <Image
            src={blog.image}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        <div className="flex flex-1 flex-col p-4 pt-5">
          <div className="flex items-center justify-between text-sm text-muted">
            <span>{blog.category}</span>
            <span>{blog.readingTime}</span>
          </div>

          <HeadingTag className="mt-3 text-lg font-medium tracking-tight md:text-xl">{blog.title}</HeadingTag>
          <p className="mt-4 text-sm text-muted">{blog.description}</p>

          <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-medium">
            Read article
            <ArrowUpRight
              size={16}
              aria-hidden
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </Link>
    </article>
  );
}

export default BlogCard;
