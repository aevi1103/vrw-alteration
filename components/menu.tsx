"use client";

import type { MouseEvent } from "react";
import { cn } from "@/lib/utils";

export const SECTIONS = [
  { id: "services", label: "Prices" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export function AppMenu({
  orientation = "horizontal",
  onNavigate,
}: {
  orientation?: "horizontal" | "vertical";
  /** Called after any menu item is activated (e.g. to close a sheet). */
  onNavigate?: () => void;
}) {
  const vertical = orientation === "vertical";

  const handleClick = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (!target) return; // e.g. on another page: let the browser follow `/#id`
    event.preventDefault();
    onNavigate?.();
    // Sections carry scroll-margin-top, so scrollIntoView clears the sticky header.
    target.scrollIntoView({ behavior: "smooth" });
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <nav aria-label="Main">
      <ul className={cn("flex", vertical ? "flex-col gap-2" : "items-center gap-7")}>
        {SECTIONS.map((section, index) => (
          <li
            key={section.id}
            className={cn(vertical && "animate-rise")}
            style={vertical ? { animationDelay: `${120 + index * 60}ms` } : undefined}
          >
            <a
              href={`/#${section.id}`}
              onClick={(event) => handleClick(event, section.id)}
              className={cn(
                "relative inline-block rounded-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                // Underline grows from the left on hover/focus.
                "after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 focus-visible:after:scale-x-100",
                vertical ? "py-1 text-4xl font-extrabold tracking-tight" : "text-[0.95rem]"
              )}
            >
              {section.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
