import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/sections/SectionIntro";
import { StepTrack } from "@/components/sections/StepTrack";
import type { ServiceSection } from "@/lib/content/services";

/**
 * "What to expect" section: intro and photo, then the section's bullets as a
 * numbered sequence (see StepTrack).
 */
export function StepsSection({
  section,
  index,
  tone = "white",
}: {
  section: ServiceSection;
  index: number;
  tone?: "white" | "blush" | "blush-soft";
}) {
  return (
    <Section tone={tone}>
      <Container size="wide">
        <div className="grid items-center gap-10 md:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <SectionIntro section={section} index={index} />
          <Reveal className="relative mx-auto w-full max-w-md md:max-w-none">
            <div
              className="absolute -bottom-4 -right-4 left-8 top-8 rounded-[1.75rem] bg-blush-200/80 sm:-bottom-5 sm:-right-5"
              aria-hidden="true"
            />
            <Photo
              src={section.image}
              alt={section.heading}
              slot={section.imageSlot}
              aspect="aspect-[4/3]"
              shape={section.imageShape ?? "rounded"}
              sizes="(max-width: 768px) 100vw, 40vw"
              className="shadow-[0_30px_60px_-42px_rgba(45,45,45,0.6)]"
            />
          </Reveal>
        </div>

        <StepTrack
          steps={section.bullets ?? []}
          cardClassName={tone === "white" ? "bg-cream" : "bg-white"}
          className="mt-14 lg:mt-16"
        />
      </Container>
    </Section>
  );
}
