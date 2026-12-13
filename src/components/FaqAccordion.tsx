import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/content/faq";
import { cn } from "@/lib/utils";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mx-auto max-w-3xl space-y-3.5">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.q}
            className={cn(
              "rounded-2xl overflow-hidden transition-all duration-300",
              isOpen
                ? "border border-purple-400/50 bg-gradient-to-br from-[#1D1233] to-[#150E24] shadow-[0_14px_40px_-14px_rgba(168,85,247,0.45)]"
                : "vexa-card hover:border-purple-400/35",
            )}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left transition-colors hover:bg-purple-500/5"
            >
              <span className="font-display text-base sm:text-lg font-semibold text-[#FAF5FF]">
                {item.q}
              </span>
              <span
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-full border transition-all duration-300",
                  isOpen
                    ? "border-pink-400/50 bg-gradient-to-br from-[#A855F7]/30 to-[#EC4899]/30 text-[#FAF5FF] rotate-180"
                    : "border-purple-500/25 bg-purple-500/10 text-[#B8A8CF]",
                )}
                aria-hidden="true"
              >
                <ChevronDown className="size-4" />
              </span>
            </button>
            {isOpen && (
              <div
                id={`faq-panel-${i}`}
                className="border-t border-purple-500/15 px-5 pt-4 pb-5 text-sm sm:text-base text-[#B8A8CF] leading-relaxed"
              >
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
