import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/sections/SectionIntro";
import { cn } from "@/lib/cn";
import type { ServiceSection } from "@/lib/content/services";

/**
 * Alternating content row: a framed photo on one side, a numbered heading,
 * lead paragraph, and optional checklist cards on the other. `reverse` puts
 * the photo on the right. Rows with a checklist keep the photo pinned while
 * the text scrolls on large screens.
 */
export function PingPong({
  section,
  index,
  reverse = false,
  tone = "white",
}: {
  section: ServiceSection;
  index: number;
  reverse?: boolean;
  tone?: "white" | "blush" | "blush-soft";
}) {
  const bullets = section.bullets ?? [];
  const hasBullets = bullets.length > 0;
  const cardBg = tone === "white" ? "bg-cream" : "bg-white";

  return (
    <Section tone={tone}>
      <Container size="wide">
        <div
          className={cn(
            "grid gap-12 md:grid-cols-2 lg:gap-20",
            hasBullets ? "md:items-start" : "md:items-center",
          )}
        >
          <Reveal
            className={cn(
              "relative mx-auto w-full max-w-md md:max-w-none",
              hasBullets && "md:sticky md:top-32",
              reverse && "md:order-2",
            )}
          >
            <div
              className={cn(
                "absolute -bottom-4 top-8 rounded-[1.75rem] bg-blush-200/80 sm:-bottom-5",
                reverse ? "-right-4 left-8 sm:-right-5" : "-left-4 right-8 sm:-left-5",
                section.imageShape === "arch" && "rounded-t-[8rem]",
              )}
              aria-hidden="true"
            />
            <Photo
              src={section.image}
              alt={section.heading}
              slot={section.imageSlot}
              aspect="aspect-[4/5]"
              shape={section.imageShape ?? "rounded"}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="shadow-[0_30px_60px_-42px_rgba(45,45,45,0.6)]"
            />
          </Reveal>

          <div className={cn(reverse && "md:order-1")}>
            <SectionIntro section={section} index={index} />

            {hasBullets ? (
              <ul className="mt-9 grid gap-3.5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                {bullets.map((b, i) => (
                  <Reveal
                    as="li"
                    key={b.title}
                    delay={i * 70}
                    className={cn(
                      bullets.length % 2 === 1 &&
                        i === bullets.length - 1 &&
                        "sm:col-span-2 md:col-span-1 lg:col-span-2",
                    )}
                  >
                    <div
                      className={cn(
                        "flex h-full gap-4 rounded-2xl border border-blush-200 p-5",
                        cardBg,
                      )}
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-coral text-white">
                        <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display text-lg leading-snug text-ink">
                          {b.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-stone">
                          {b.body}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </Container>
    </Section>
  );
}
