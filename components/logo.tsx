import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** Wordmark logo linking home. Size it with a width class, e.g. `w-[180px]`. */
export function LogoMark({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="VRW Alteration home"
      className={cn(
        "block shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4",
        className
      )}
    >
      <Image
        src="/logo.png"
        alt="VRW Alteration"
        width={1944}
        height={437}
        priority={priority}
        sizes="200px"
        className="h-auto w-full"
      />
    </Link>
  );
}
