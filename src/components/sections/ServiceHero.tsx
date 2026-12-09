import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Phone, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { HeartMark } from "@/components/brand/HeartMark";
import { site } from "@/lib/site";
import { reviewSummary } from "@/lib/content/testimonials";
import type { Service } from "@/lib/content/services";

type Crumb = { name: string; href: string };

const laserCredential = site.credentials.find((c) => c.abbr === "LightScalpel");

/**
 * Service page hero: a light, editorial split layout. Copy and both calls to
 * action sit first (so they stay above the fold on phones), with an arch-top
 * photo, a service label, and a small trust row built from site data.
 */
export function ServiceHero({
  service,
  crumbs,
}: {
  service: Service;
  crumbs: Crumb[];
}) {
  const { eyebrow, title, subhead, intro, image, imageSlot } = service.hero;
  return (
    <section className="relative isolate overflow-hidden bg-soft-hero">
      <HeartMark className="pointer-events-none absolute -left-16 top-24 -z-10 h-56 w-56 text-coral/[0.07]" />

      <Container size="wide">
        <div className="grid items-center gap-10 pb-14 pt-6 sm:pt-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:pb-20 lg:pt-14">
          {/* Copy */}
          <div>
            <nav aria-label="Breadcrumb" className="text-[0.8rem] text-stone sm:text-sm">
              <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
                {crumbs.map((c, i) => (
                  <li key={c.href} className="inline-flex items-center gap-1.5">
                    {i > 0 ? (
                      <ChevronRight
                        className="h-3.5 w-3.5 text-coral/70"
                        aria-hidden="true"
                      />
                    ) : null}
                    {i === crumbs.length - 1 ? (
                      <span aria-current="page" className="text-charcoal">
                        {c.name}
                      </span>
                    ) : (
                      <Link
                        href={c.href}
                        className="transition-colors hover:text-coral-deep"
                      >
                        {c.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ol>
            </nav>

            <p className="mt-5 font-display text-lg italic leading-snug text-coral-deep sm:mt-7 sm:text-xl">
              {title}
            </p>
            <h1 className="mt-2.5 text-[2.1rem] leading-[1.08] sm:text-5xl lg:text-[3.35rem]">
              {subhead}
            </h1>
            <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-charcoal/80 sm:mt-6 sm:text-lg">
              {intro}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:gap-4">
              <Button href={site.bookingUrl} size="lg" className="py-3.5 sm:py-4">
                {site.bookingLabel}
              </Button>
              <Button
                href={site.phoneHref}
                variant="outline"
                size="lg"
                className="bg-white/70 py-3.5 sm:py-4"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Us
              </Button>
            </div>

            {/* Trust row: built only from existing site data */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-coral/20 pt-6 sm:mt-10">
              <div className="flex items-center gap-3">
                <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-blush-200 ring-2 ring-white">
                  <Image
                    src="/images/dr-kacie-founder.jpg"
                    alt=""
                    width={88}
                    height={88}
                    className="h-full w-full object-cover object-top"
                  />
                </span>
                <span className="leading-tight">
                  <span className="block font-display text-base text-ink">
                    {site.founder}
                  </span>
                  {laserCredential ? (
                    <span className="mt-0.5 block text-xs text-stone">
                      {laserCredential.label}
                    </span>
                  ) : null}
                </span>
              </div>
              <span className="hidden h-9 w-px bg-coral/25 sm:block" aria-hidden="true" />
              <div className="flex items-center gap-2.5">
                <span className="flex gap-0.5" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </span>
                <span className="text-sm text-stone">
                  <span className="font-semibold text-ink">
                    {reviewSummary.rating.toFixed(1)}
                  </span>{" "}
                  on {reviewSummary.source}
                </span>
              </div>
            </div>
          </div>

          {/* Photo */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              className="absolute -bottom-4 -right-4 left-8 top-10 -z-10 rounded-[1.75rem] rounded-t-[9rem] bg-blush-300/60 sm:-bottom-5 sm:-right-5"
              aria-hidden="true"
            />
            <Photo
              src={image}
              alt={subhead}
              slot={imageSlot}
              aspect="aspect-[4/3] sm:aspect-[5/4] lg:aspect-[4/5]"
              shape="arch"
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="shadow-[0_30px_60px_-40px_rgba(45,45,45,0.55)]"
            />
            <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold tracking-wide text-coral-deep shadow-[0_12px_30px_-18px_rgba(45,45,45,0.5)] sm:left-6 sm:top-6 lg:left-auto lg:right-6">
              <HeartMark className="h-3.5 w-3.5 text-coral" />
              {eyebrow}
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
