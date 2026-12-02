import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import Copy from "./copy";

type SubHeadingProps = {
  children: ReactNode;
  className?: string;
  animate?: boolean;
  delay?: number;
};

function SubHeading({ children, className, animate = true, delay = 0.2 }: SubHeadingProps) {
  const text = <p className={cn("pt-5 text-lg text-muted sm:text-xl md:text-2xl", className)}>{children}</p>;

  return animate ? <Copy delay={delay}>{text}</Copy> : text;
}

export default SubHeading;
