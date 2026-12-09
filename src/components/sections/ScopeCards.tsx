import { Heart, ShieldCheck, Sparkles, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import type { ScopeCard } from "@/lib/content/services";

const icons = [Heart, ShieldCheck, Sparkles, Users];

/**
 * "Our approach" pillars: a sticky intro column beside a 2x2 grid of numbered
 * cards. Structure adapted from a bento feature grid; styling is Latched's own.
 */
export function ScopeCards({
  eyebrow,
  title,
  intro,
  cards,
  tone = "white",
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  cards: ScopeCard[];
  tone?: "white" | "blush" | "cream";
}) {
  return (
    <Section tone={tone}>
      <Container size="wide">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <p className="eyebrow mb-3">{eyebrow}</p>
            <h2 className="text-[2.15rem] leading-[1.12] sm:text-[2.5rem] lg:text-[2.75rem]">
              {title}
            </h2>
            {intro ? (
              <p className="mt-5 text-base leading-relaxed text-stone sm:text-lg">
                {intro}
              </p>
            ) : null}
          </Reveal>

          <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            {cards.map((card, i) => {
              const Icon = icons[i % icons.length];
              return (
                <Reveal as="li" key={card.title} delay={(i % 2) * 90}>
                  <article className="group flex h-full flex-col rounded-[1.75rem] border border-blush-200 bg-cream p-7 transition-[border-color,box-shadow] duration-300 hover:border-coral/40 hover:shadow-[0_24px_50px_-34px_rgba(196,110,120,0.7)] sm:p-8">
                    <div className="flex items-start justify-between gap-4">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-coral-deep shadow-[0_10px_24px_-16px_rgba(196,110,120,0.8)] ring-1 ring-blush-200">
                        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <span
                        className="font-display text-2xl text-coral/45"
                        aria-hidden="true"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-xl leading-snug text-ink">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-[0.95rem] leading-relaxed text-stone">
                      {card.body}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
