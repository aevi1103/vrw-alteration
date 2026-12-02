import type { AboutContent } from "@/lib/types/site";
import { AnimatedComponent } from "./animated-component";

export function About({ about }: { about: AboutContent }) {
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <h2 className="section-title lg:col-span-4">{about.title}</h2>
      <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
        {about.sections.map((section, index) => (
          <AnimatedComponent key={section.heading} delay={index * 120}>
            <span
              aria-hidden="true"
              className="block w-12 border-t-[3px] border-dashed border-brand-teal"
            />
            <h3 className="mt-4 text-xl font-bold tracking-tight">{section.heading}</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{section.text}</p>
          </AnimatedComponent>
        ))}
      </div>
    </div>
  );
}
