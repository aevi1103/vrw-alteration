import { cn } from "@/lib/utils";

/** Enough inches to span very wide screens (48px per inch). */
const INCHES = Array.from({ length: 64 }, (_, i) => i + 1);

/**
 * Decorative tape measure strip. Tick marks come from the `.tape` class in
 * globals.css; every 12th inch (each foot) is highlighted like a real tape.
 */
export function TapeMeasure({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("overflow-x-clip", className)}>
      <div className="-mx-8 -rotate-1 drop-shadow-[0_10px_18px_hsl(var(--ink)/0.18)]">
        <div className="tape flex h-14 animate-unroll select-none border-y border-ink/15 [animation-delay:450ms] md:h-16">
          {INCHES.map((inch) => (
            <span
              key={inch}
              className={cn(
                "flex w-12 shrink-0 items-end justify-end pb-1.5 pr-1 text-sm font-semibold tabular-nums leading-none text-ink/80",
                inch % 12 === 0 && "font-extrabold text-brand-teal"
              )}
            >
              {inch}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
