"use client";

import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { useRef } from "react";

type Skill = { name: string; percentage: number };

/** Progress bars that fill on scroll (static at full value for reduced motion). */
export default function SkillBars({ skills }: { skills: Skill[] }) {
  const ref = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motionOK, () => {
        gsap.from("[data-skill-fill]", {
          scaleX: 0,
          duration: 1.15,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <ul ref={ref} className="space-y-6">
      {skills.map((skill) => (
        <li key={skill.name}>
          <div className="mb-3 flex items-center justify-between gap-4">
            <span className="text-sm font-medium">{skill.name}</span>
            <span className="text-xs text-muted">{skill.percentage}%</span>
          </div>
          <div
            className="h-1.5 overflow-hidden rounded-full bg-foreground/10"
            role="progressbar"
            aria-label={skill.name}
            aria-valuenow={skill.percentage}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              data-skill-fill
              className="h-full origin-left rounded-full bg-foreground"
              style={{ width: `${skill.percentage}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
