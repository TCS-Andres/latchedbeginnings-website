import { cn } from "@/lib/cn";
import { splitLead } from "@/lib/text";
import type { ServiceSection } from "@/lib/content/services";

/**
 * Numbered eyebrow, heading, and body for a service page content section.
 * The body's first sentence is set as a serif lead for an editorial rhythm;
 * the copy itself is unchanged.
 */
export function SectionIntro({
  section,
  index,
  className,
}: {
  section: ServiceSection;
  index: number;
  className?: string;
}) {
  const { lead, rest } = splitLead(section.body);
  return (
    <div className={className}>
      <div className="mb-4 flex items-center gap-3">
        <span
          className="font-sans text-xs font-semibold tracking-[0.22em] text-coral-deep"
          aria-hidden="true"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="h-px w-8 bg-coral/50" aria-hidden="true" />
        <p className="eyebrow">{section.eyebrow}</p>
      </div>
      <h2 className="text-[2.15rem] leading-[1.12] sm:text-[2.5rem] lg:text-[2.75rem]">
        {section.heading}
      </h2>
      <p
        className={cn(
          "mt-6 leading-relaxed",
          rest
            ? "font-display text-xl leading-snug text-ink sm:text-[1.4rem]"
            : "text-base text-stone sm:text-lg",
        )}
      >
        {lead}
      </p>
      {rest ? (
        <p className="mt-4 text-base leading-relaxed text-stone sm:text-lg">
          {rest}
        </p>
      ) : null}
    </div>
  );
}
