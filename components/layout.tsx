import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Full-height page shell. */
export function Layout({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("flex min-h-screen flex-col", className)}>{children}</div>;
}

/** Full-bleed page section with a centered content container. */
export function PageContainer({
  children,
  className,
  innerClassName,
  id,
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn("scroll-mt-16 py-20 md:scroll-mt-20 md:py-28", className)}>
      <div className={cn("container", innerClassName)}>{children}</div>
    </section>
  );
}
