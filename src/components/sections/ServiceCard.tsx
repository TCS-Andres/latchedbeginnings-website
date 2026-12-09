import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { serviceCardImage, type Service } from "@/lib/content/services";

/**
 * Photo card for one service. Shared by the homepage grid, the services
 * overview, and the Related Services row on each service page.
 */
export function ServiceCard({
  service,
  headingLevel = "h3",
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw",
}: {
  service: Service;
  headingLevel?: "h2" | "h3";
  sizes?: string;
}) {
  const Heading = headingLevel;
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-blush-200 bg-white transition-shadow duration-300 hover:shadow-[0_24px_50px_-30px_rgba(196,110,120,0.6)]">
      <Photo
        src={serviceCardImage(service)}
        alt={service.shortTitle}
        slot={service.photoSlot}
        aspect="aspect-[4/3]"
        shape="soft"
        className="rounded-none"
        sizes={sizes}
      />
      <div className="flex flex-1 flex-col p-7">
        <Heading className="font-display text-xl text-ink">
          {service.shortTitle}
        </Heading>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-stone">
          {service.excerpt}
        </p>
        <Link
          href={`/services/${service.slug}`}
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-coral-deep transition-colors hover:text-coral"
        >
          Learn more
          <span className="sr-only"> about {service.shortTitle}</span>
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </div>
  );
}
