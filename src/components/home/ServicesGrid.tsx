import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { services } from "@/lib/content/services";

export function ServicesGrid() {
  return (
    <Section tone="white">
      <Container size="wide">
        <div>
          <p className="eyebrow mb-3">What We Do</p>
          <h2 className="max-w-2xl text-[2.15rem] leading-[1.12] sm:text-[2.5rem] md:text-5xl">
            Gentle, Whole-Baby Care From First Visit to Full Healing
          </h2>
        </div>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <Reveal as="article" key={service.slug} delay={i * 90}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button href="/services" variant="outline" size="lg">
            View all services
          </Button>
        </div>
      </Container>
    </Section>
  );
}
