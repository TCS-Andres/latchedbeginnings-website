import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/layout/PageHero";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { services } from "@/lib/content/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Tongue and lip tie evaluations, gentle CO2 laser tongue tie and lip tie releases, and post-op care for babies in Austin, TX with Dr. Kacie Culotta, DMD.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" },
        ]}
      />
      <PageHero
        eyebrow="What We Do"
        title="Whole-Baby Care, From First Visit to Full Healing"
        intro="Every family who walks through our door is met with patience and expertise. From evaluation to release to recovery, here is how Latched Beginnings supports your baby."
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
        ]}
        cta={{ label: site.bookingLabel, href: site.bookingUrl }}
      />

      <Section tone="white">
        <Container size="wide">
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, i) => (
              <Reveal as="article" key={service.slug} delay={i * 90}>
                <ServiceCard service={service} headingLevel="h2" />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
