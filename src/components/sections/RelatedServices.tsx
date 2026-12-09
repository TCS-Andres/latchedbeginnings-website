import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";
import {
  serviceCardImage,
  type Service,
} from "@/lib/content/services";

/**
 * "Related Services" row at the end of each service page: inset photo cards
 * where the whole card is one link (the title), with a soft hover lift.
 */
export function RelatedServices({
  services,
  tone = "white",
}: {
  services: Service[];
  tone?: "white" | "blush" | "cream";
}) {
  if (services.length === 0) return null;
  return (
    <Section tone={tone}>
      <Container size="wide">
        <Reveal className="mb-10 max-w-2xl sm:mb-12">
          <p className="eyebrow mb-3">Related Services</p>
          <h2 className="text-[2.15rem] leading-[1.12] sm:text-[2.5rem] lg:text-[2.75rem]">
            More Ways We Care for Your Baby
          </h2>
        </Reveal>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal as="li" key={service.slug} delay={i * 90}>
              <article className="group relative flex h-full flex-col rounded-[1.75rem] border border-blush-200 bg-white p-3 transition-[box-shadow,border-color,transform] duration-300 hover:-translate-y-1 hover:border-coral/40 hover:shadow-[0_28px_56px_-36px_rgba(196,110,120,0.75)] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-coral-deep has-[:focus-visible]:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                <Photo
                  src={serviceCardImage(service)}
                  alt={service.shortTitle}
                  slot={service.photoSlot}
                  aspect="aspect-[4/3]"
                  shape="soft"
                  className="rounded-[1.35rem] [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-[1.04] motion-reduce:[&_img]:transition-none"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="flex flex-1 flex-col px-3 pb-3 pt-5 sm:px-4">
                  <h3 className="font-display text-xl text-ink">
                    <Link
                      href={`/services/${service.slug}`}
                      className="after:absolute after:inset-0 after:rounded-[1.75rem] focus-visible:outline-none"
                    >
                      {service.shortTitle}
                    </Link>
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-stone">
                    {service.excerpt}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-blush-200 pt-4">
                    <span className="text-sm font-semibold text-coral-deep">
                      Learn more
                    </span>
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-blush text-coral-deep transition-colors duration-300 group-hover:bg-coral group-hover:text-white"
                      aria-hidden="true"
                    >
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
