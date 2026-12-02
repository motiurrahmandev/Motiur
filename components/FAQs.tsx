"use client";

import { faqs } from "@/data/data";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { ChevronDown } from "lucide-react";
import { useId, useRef, useState } from "react";
import Section from "./ui/section";
import SectionHeader from "./ui/section-header";

/**
 * Accessible accordion: real <button>s with aria-expanded/aria-controls,
 * keyboard operable. Answers stay in the DOM (hidden), so they're crawlable
 * and match the FAQPage JSON-LD emitted by the page.
 */
function FAQs() {
  const [openId, setOpenId] = useState<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const baseId = useId();

  useGSAP(
    () => {
      const reduced = !window.matchMedia(MQ.motionOK).matches;

      faqs.forEach((faq) => {
        const isOpen = openId === faq.id;
        const answer = rootRef.current?.querySelector<HTMLElement>(`[data-answer="${faq.id}"]`);
        const icon = rootRef.current?.querySelector<HTMLElement>(`[data-icon="${faq.id}"]`);
        const duration = reduced ? 0 : 0.3;

        if (answer) {
          gsap.to(answer, {
            height: isOpen ? "auto" : 0,
            autoAlpha: isOpen ? 1 : 0,
            duration,
            ease: "power2.inOut",
            overwrite: "auto",
          });
        }
        if (icon) gsap.to(icon, { rotation: isOpen ? 180 : 0, duration, ease: "power2.out", overwrite: "auto" });
      });
    },
    { scope: rootRef, dependencies: [openId] },
  );

  return (
    <Section tone="inverted" aria-labelledby="faq-title">
      <div className="flex flex-col justify-between gap-8 md:flex-row">
        <SectionHeader
          id="faq-title"
          title="FAQs"
          description="Answers to questions clients often ask before starting a project."
          descriptionClassName="max-w-sm"
        />

        <div ref={rootRef} className="flex flex-col gap-4 md:w-2xl">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `${baseId}-panel-${faq.id}`;
            const buttonId = `${baseId}-button-${faq.id}`;

            return (
              <div key={faq.id} className="rounded-lg bg-neutral-600 dark:bg-neutral-300">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-lg text-neutral-200 sm:px-8 md:text-xl dark:text-neutral-800"
                  >
                    {faq.question}
                    <span data-icon={faq.id} aria-hidden className="shrink-0">
                      <ChevronDown size={20} className="text-muted" />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  data-answer={faq.id}
                  className="overflow-hidden"
                  style={{ height: 0, opacity: 0, visibility: "hidden" }}
                >
                  <p className="px-5 pb-5 text-neutral-300 sm:px-8 dark:text-neutral-700">{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

export default FAQs;
