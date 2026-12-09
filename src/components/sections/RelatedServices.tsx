import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceCard } from "@/components/sections/ServiceCard";
import type { Service } from "@/lib/content/services";

/** "Related Services" row at the end of each service page. */
export function RelatedServices({
  services,
  tone = "cream",
}: {
  services: Service[];
  tone?: "white" | "blush" | "cream";
}) {
  if (services.length === 0) return null;
  return (
    <Section tone={tone}>
      <Container size="wide">
        <div className="mb-10 text-center">
          <p className="eyebrow mb-3">Related Services</p>
          <h2 className="text-[2.15rem] leading-[1.12] sm:text-[2.5rem]">
            More Ways We Care for Your Baby
          </h2>
        </div>
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal as="article" key={service.slug} delay={i * 90}>
              <ServiceCard
                service={service}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
