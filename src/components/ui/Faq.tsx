"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/cn";

export type FaqItem = { question: string; answer: string };

/**
 * Accessible accordion FAQ. Pair with <FaqJsonLd> on the page for SEO.
 * `variant="cards"` renders each question as its own soft card (service pages).
 * Each trigger is a native button (Enter / Space), exposes aria-expanded and
 * aria-controls, and collapsed answers are inert so focus skips them.
 */
export function Faq({
  items,
  variant = "default",
  className,
}: {
  items: FaqItem[];
  variant?: "default" | "cards";
  className?: string;
}) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();
  const cards = variant === "cards";

  return (
    <div
      className={cn(
        cards
          ? "space-y-3"
          : "mx-auto max-w-3xl divide-y divide-blush-200 overflow-hidden rounded-[1.5rem] border border-blush-200 bg-white",
        className,
      )}
    >
      {items.map((item, i) => {
        const isOpen = open === i;
        const buttonId = `${baseId}-q-${i}`;
        const panelId = `${baseId}-a-${i}`;
        return (
          <div
            key={i}
            className={cn(
              cards &&
                "rounded-[1.25rem] border bg-white transition-[border-color,box-shadow] duration-300 motion-reduce:transition-none",
              cards &&
                (isOpen
                  ? "border-coral/40 shadow-[0_22px_44px_-34px_rgba(196,110,120,0.8)]"
                  : "border-blush-200 hover:border-coral/30"),
            )}
          >
            <h3>
              <button
                type="button"
                id={buttonId}
                className={cn(
                  "flex w-full items-center justify-between gap-4 text-left",
                  cards
                    ? "rounded-[1.25rem] px-5 py-5 sm:px-6"
                    : "px-6 py-5",
                )}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span
                  className={cn(
                    "font-display text-ink",
                    cards ? "text-[1.05rem] leading-snug sm:text-lg" : "text-lg",
                  )}
                >
                  {item.question}
                </span>
                {cards ? (
                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300 motion-reduce:transition-none",
                      isOpen ? "bg-coral text-white" : "bg-blush text-coral-deep",
                    )}
                    aria-hidden="true"
                  >
                    <Plus
                      className={cn(
                        "h-4 w-4 transition-transform duration-300 motion-reduce:transition-none",
                        isOpen && "rotate-45",
                      )}
                    />
                  </span>
                ) : (
                  <Plus
                    className={cn(
                      "h-5 w-5 shrink-0 text-coral-deep transition-transform duration-300 motion-reduce:transition-none",
                      isOpen && "rotate-45",
                    )}
                    aria-hidden="true"
                  />
                )}
              </button>
            </h3>
            <div
              id={panelId}
              inert={!isOpen}
              className={cn(
                "grid transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <p
                  className={cn(
                    "text-base leading-relaxed text-stone",
                    cards ? "px-5 pb-6 sm:px-6 sm:pr-16" : "px-6 pb-6",
                  )}
                >
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
