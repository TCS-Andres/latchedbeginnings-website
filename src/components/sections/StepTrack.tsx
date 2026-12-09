import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

const cols: Record<number, string> = {
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
};

/**
 * Numbered step sequence: a vertical timeline on phones and tablets, and a
 * connected horizontal track on large screens. Structure adapted from a
 * how-it-works timeline; styling is Latched's own.
 */
export function StepTrack({
  steps,
  cardClassName = "bg-cream",
  className,
}: {
  steps: { title: string; body: string }[];
  /** Card surface, so cards contrast with the section tone. */
  cardClassName?: string;
  className?: string;
}) {
  if (steps.length === 0) return null;
  return (
    <ol
      className={cn(
        "grid lg:gap-6",
        cols[steps.length] ?? "lg:grid-cols-4",
        className,
      )}
    >
      {steps.map((step, i) => {
        const isLast = i === steps.length - 1;
        return (
          <Reveal
            as="li"
            key={step.title}
            delay={i * 90}
            className="flex gap-5 lg:flex-col lg:gap-6"
          >
            <div className="flex flex-col items-center lg:flex-row">
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-coral/40 bg-white font-display text-lg text-coral-deep shadow-[0_10px_24px_-14px_rgba(196,110,120,0.9)]"
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              {!isLast ? (
                <span
                  className="mt-2 w-px flex-1 bg-coral/30 lg:-mr-6 lg:ml-2 lg:mt-0 lg:h-px lg:w-auto"
                  aria-hidden="true"
                />
              ) : null}
            </div>
            <div className={cn("flex-1", !isLast && "pb-5 lg:pb-0")}>
              <div
                className={cn(
                  "h-full rounded-[1.5rem] border border-blush-200 p-6",
                  cardClassName,
                )}
              >
                <h3 className="font-display text-xl leading-snug text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-stone">
                  {step.body}
                </p>
              </div>
            </div>
          </Reveal>
        );
      })}
    </ol>
  );
}
