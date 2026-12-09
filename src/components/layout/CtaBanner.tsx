import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { HeartMark } from "@/components/brand/HeartMark";
import { site } from "@/lib/site";

const EYEBROW = "We are here to help your family";
const TITLE = "Healthy Beginnings Start With One Gentle Conversation";
const BODY =
  "Book an evaluation with Dr. Kacie Culotta. We will listen, look at your baby's feeding and oral function with care, and help you decide the right next step. No pressure, ever.";

/**
 * Sitewide pre-footer call to action. Rendered globally in the root layout
 * (centered variant). Service pages hide the global copy and render the
 * `split` variant themselves, which adds Dr. Culotta's photo and the office
 * address beside the same message.
 */
export function CtaBanner({
  variant = "centered",
}: {
  variant?: "centered" | "split";
}) {
  if (variant === "split") {
    return (
      <section className="bg-white">
        <Container size="wide">
          <Reveal className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-coral-deep via-coral-deep to-coral">
            <HeartMark className="absolute -left-10 -top-12 h-48 w-48 text-white/10" />
            <div className="relative grid md:grid-cols-[1.3fr_0.7fr] lg:grid-cols-[1.25fr_0.75fr]">
              <div className="px-6 py-14 text-white sm:px-12 sm:py-16 lg:px-16 lg:py-20">
                <p className="font-display text-lg italic text-white/90">
                  {EYEBROW}
                </p>
                <h2 className="mt-3 text-3xl text-white sm:text-4xl md:text-[2.75rem] md:leading-[1.12]">
                  {TITLE}
                </h2>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-white sm:text-lg">
                  {BODY}
                </p>
                <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                  <Button href={site.bookingUrl} variant="white" size="lg">
                    {site.bookingLabel}
                  </Button>
                  <a
                    href={site.phoneHref}
                    className="inline-flex items-center justify-center gap-2 font-semibold text-white transition-opacity hover:opacity-80"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {site.phone}
                  </a>
                </div>
                <a
                  href={site.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-start gap-2 border-t border-white/25 pt-6 text-sm text-white/85 transition-colors hover:text-white"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  {site.address.full}
                </a>
              </div>

              <div className="relative hidden md:block">
                <div className="absolute bottom-0 left-0 right-8 top-14 overflow-hidden rounded-t-[10rem] border-[6px] border-b-0 border-white/35 bg-blush-200 lg:right-14 lg:top-16">
                  <Image
                    src="/images/dr-kacie-founder.jpg"
                    alt="Dr. Kacie Culotta, DMD, founder of Latched Beginnings"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 30vw, 22rem"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    );
  }

  return (
    <section className="bg-white">
      <Container size="wide">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-coral via-coral to-coral-soft px-6 py-14 text-center sm:px-12 sm:py-20">
          <HeartMark className="absolute -right-6 -top-6 h-40 w-40 text-white/15" />
          <HeartMark className="absolute -bottom-10 -left-8 h-44 w-44 text-white/10" />
          <div className="relative mx-auto max-w-2xl">
            <p className="font-display text-lg italic text-white/90">
              {EYEBROW}
            </p>
            <h2 className="mt-3 text-3xl text-white sm:text-4xl md:text-[2.75rem]">
              {TITLE}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/90 sm:text-lg">
              {BODY}
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href={site.bookingUrl} variant="white" size="lg">
                {site.bookingLabel}
              </Button>
              <a
                href={site.phoneHref}
                className="inline-flex items-center gap-2 font-semibold text-white transition-opacity hover:opacity-80"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {site.phone}
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
