import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceHero } from "@/components/sections/ServiceHero";
import { ScopeCards } from "@/components/sections/ScopeCards";
import { PingPong } from "@/components/sections/PingPong";
import { StepsSection } from "@/components/sections/StepsSection";
import { ServiceFaq } from "@/components/sections/ServiceFaq";
import { ChecklistCta } from "@/components/sections/ChecklistCta";
import { RelatedServices } from "@/components/sections/RelatedServices";
import { Testimonials } from "@/components/home/Testimonials";
import { Steps } from "@/components/home/Steps";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/seo/JsonLd";
import {
  services,
  getService,
  getRelatedServices,
} from "@/lib/content/services";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.metaTitle} | ${site.name}`,
      description: service.metaDescription,
      url: `${site.url}/services/${service.slug}`,
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: service.shortTitle, href: `/services/${service.slug}` },
  ];

  return (
    <>
      <BreadcrumbJsonLd
        items={crumbs.map((c) => ({ name: c.name, url: c.href }))}
      />
      <FaqJsonLd items={service.faqs} />

      <ServiceHero service={service} crumbs={crumbs} />

      <ScopeCards
        eyebrow={service.scope.eyebrow}
        title={service.scope.title}
        intro={service.scope.intro}
        cards={service.scope.cards}
      />

      {service.sections.map((section, i) => {
        // Soft blush bands alternate with white for a steady rhythm.
        const tone = i % 2 === 1 ? "white" : i % 4 === 0 ? "blush" : "blush-soft";
        return section.layout === "steps" ? (
          <StepsSection
            key={section.heading}
            section={section}
            index={i}
            tone={tone}
          />
        ) : (
          <PingPong
            key={section.heading}
            section={section}
            index={i}
            reverse={i % 2 === 1}
            tone={tone}
          />
        );
      })}

      {/* FAQ (SEO enhancement, with FAQ schema) */}
      <ServiceFaq items={service.faqs} />

      <RelatedServices services={getRelatedServices(service)} />

      <Testimonials />
      <Steps variant="timeline" />
      <ChecklistCta />
      <CtaBanner variant="split" />
    </>
  );
}
