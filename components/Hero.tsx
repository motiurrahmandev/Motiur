import Container from "./Container";
import Button from "./ui/button";
import Copy from "./ui/copy";
import Reveal from "./ui/reveal";
import SubHeading from "./ui/sub-heading";

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="flex min-h-[calc(100svh-4rem)] items-center py-16 md:py-24">
      <Container>
        <Copy animationOnScroll={false}>
          <h1 id="hero-title" className="text-[clamp(2.5rem,9vw,8rem)] font-bold leading-[0.95]">
            I DESIGN. <br /> I BUILD. I MAKE <br />
            THE WEB BETTER.
          </h1>
        </Copy>

        <SubHeading className="max-w-3xl">
          Motiur Rahman — WordPress &amp; frontend developer building modern, responsive, high-performing
          websites that help businesses, brands, and startups stand out online.
        </SubHeading>

        <Reveal immediate delay={0.5} stagger={0.1} className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <Button href="/contact" label="Let's Talk" variant="primary" />
          <Button href="/projects" label="View My Work" variant="secondary" />
        </Reveal>
      </Container>
    </section>
  );
}

export default Hero;
