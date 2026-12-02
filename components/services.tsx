import { Button } from "@/components/ui/button";
import type { ServiceCategory } from "@/lib/types/site";
import { formatCurrency } from "@/lib/utils/format";
import { AnimatedComponent } from "./animated-component";

/** Public price list: a sticky intro beside price groups with dotted leaders. */
export function Services({ categories }: { categories: ServiceCategory[] }) {
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-28">
          <h2 className="section-title">Price list</h2>
          <p className="mt-5 max-w-sm text-lg leading-relaxed text-muted-foreground">
            Starting prices for common jobs. Not sure what your garment needs? A fitting
            consultation counts toward the cost of the work.
          </p>
          <Button asChild variant="outline-ink" size="pill" className="mt-7">
            <a href="#contact">Ask about a job</a>
          </Button>
        </div>
      </div>

      <div className="gap-x-12 sm:columns-2 lg:col-span-8">
        {categories.map((category, index) => (
          <AnimatedComponent
            key={category.category}
            delay={(index % 2) * 120}
            className="mb-12 break-inside-avoid"
          >
            <h3 className="border-t-2 border-ink pt-3 text-lg font-bold tracking-tight">
              {category.category}
            </h3>
            <ul className="mt-3 space-y-2.5">
              {category.items.map((item) => (
                <li key={item.service} className="flex items-baseline gap-2">
                  <span className="text-[0.975rem] leading-snug">{item.service}</span>
                  <span
                    aria-hidden="true"
                    className="min-w-6 flex-1 -translate-y-1 border-b-2 border-dotted border-ink/25"
                  />
                  <span className="font-semibold tabular-nums">
                    {item.priceLabel ?? formatCurrency(item.price)}
                  </span>
                </li>
              ))}
            </ul>
          </AnimatedComponent>
        ))}
      </div>
    </div>
  );
}
