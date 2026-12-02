import Link from "next/link";
import { business } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-ink py-10 text-sm text-white/70">
      <div className="container flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p>
          &copy; {new Date().getFullYear()} {business.name}, {business.location}
        </p>
        <Link
          href="/privacy-policy"
          className="w-fit rounded-sm underline-offset-4 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow"
        >
          Privacy policy
        </Link>
      </div>
    </footer>
  );
}
