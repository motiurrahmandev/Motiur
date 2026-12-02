import About from "@/components/About";
import BlogSection from "@/components/BlogSection";
import CTA from "@/components/CTASection";
import FAQs from "@/components/FAQs";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import Projects from "@/components/Projects";
import JsonLd from "@/components/seo/JsonLd";
import Services from "@/components/Services";

import { faqs } from "@/data/data";


const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <Hero />
      <About />
      <Projects />
      <Services />
      <Process />
      <FAQs />
      <BlogSection />
      <CTA />
    </>
  );
}
