import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Faq, type FaqItem } from "@/components/ui/Faq";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";

/**
 * Two-column FAQ for service pages: sticky heading and contact card on the
 * left, card accordion on the right. Structure adapted from a two-column FAQ
 * block; styling is Latched's own. Pair with <FaqJsonLd> on the page.
 */
export function ServiceFaq({
  items,
  tone = "cream",
}: {
  items: FaqItem[];
  tone?: "white" | "cream" | "blush";
}) {
  return (
    <Section tone={tone}>
      <Container size="wide">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16">
          <Reveal className="lg:sticky lg:top-32">
            <p className="eyebrow mb-3">Questions, Answered</p>
            <h2 className="text-[2.15rem] leading-[1.12] sm:text-[2.5rem] lg:text-[2.75rem]">
              Frequently Asked Questions
            </h2>
            <ContactCard className="mt-8 hidden lg:block" />
          </Reveal>

          <div>
            <Faq items={items} variant="cards" />
            <ContactCard className="mt-8 lg:hidden" />
          </div>
        </div>
      </Container>
    </Section>
  );
}

function ContactCard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "rounded-[1.5rem] border border-blush-200 bg-white p-6 shadow-[0_18px_44px_-34px_rgba(45,45,45,0.45)] sm:p-7",
        className,
      )}
    >
      <div className="flex items-center gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blush text-coral-deep">
          <Phone className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="leading-tight">
          <p className="font-display text-lg text-ink">Still have questions?</p>
          <p className="mt-1 text-sm text-stone">Our team is happy to help.</p>
        </div>
      </div>
      <Button href={site.phoneHref} className="mt-5 w-full">
        <Phone className="h-4 w-4" aria-hidden="true" />
        Call {site.phone}
      </Button>
      <Link
        href={site.bookingUrl}
        className="group mt-3 flex items-center justify-center gap-2 rounded-full py-2 text-sm font-semibold text-coral-deep transition-colors hover:text-coral"
      >
        {site.bookingLabel}
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
          aria-hidden="true"
        />
      </Link>
    </div>
  );
}
