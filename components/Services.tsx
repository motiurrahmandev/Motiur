import { services } from "@/data/data";
import ServicesCard from "./ui/services-card";
import Section from "./ui/section";
import SectionHeader from "./ui/section-header";

function Services() {
  return (
    <Section tone="inverted" aria-labelledby="services-title">
      <SectionHeader
        id="services-title"
        title={
          <>
            From idea to
            <br /> interface to launch.
          </>
        }
        description="Whether you need a website designed from scratch, a no-code solution you can manage yourself, or a completely custom frontend — I build with your goals in mind."
      />

      <div className="mt-6">
        {services.map((service) => (
          <ServicesCard key={service.id} service={service} />
        ))}
      </div>
    </Section>
  );
}

export default Services;
