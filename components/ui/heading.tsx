import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import Copy from "./copy";

type HeadingProps = {
  children: ReactNode;
  className?: string;
  /** Pick the semantic level; styling stays the same. One h1 per page. */
  as?: "h1" | "h2" | "h3";
  id?: string;
  /** Line-by-line reveal. Disable for headings inside other animations. */
  animate?: boolean;
  delay?: number;
};

function Heading({ children, className, as: Tag = "h2", id, animate = true, delay = 0.1 }: HeadingProps) {
  const heading = (
    <Tag id={id} className={cn("text-3xl font-bold uppercase md:text-5xl lg:text-6xl", className)}>
      {children}
    </Tag>
  );

  return animate ? <Copy delay={delay}>{heading}</Copy> : heading;
}

export default Heading;
