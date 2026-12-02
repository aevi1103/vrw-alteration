"use client";

import { Menu, Phone } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useScrollY } from "@/hooks/useScrollY";
import { business } from "@/lib/data";
import { cn } from "@/lib/utils";
import { LogoMark } from "./logo";
import { AppMenu } from "./menu";

const telHref = `tel:+1${business.phone.replace(/\D/g, "")}`;

/** Sticky site header: transparent over the hero, frosted white once the page scrolls. */
export function Header() {
  const { scrollY } = useScrollY();
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = scrollY > 8;

  return (
    <header
      className={cn(
        "sticky top-0 z-40 h-16 transition-[background-color,box-shadow] duration-300 md:h-20",
        scrolled
          ? "bg-white/85 shadow-[0_1px_0_hsl(var(--ink)/0.08)] backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <div className="container flex h-full items-center justify-between gap-6">
        <LogoMark priority className="w-[150px] md:w-[180px]" />

        <div className="hidden items-center gap-8 md:flex">
          <AppMenu />
          <Button asChild variant="ink" size="pill">
            <a href={telHref}>
              <Phone />
              {business.phone}
            </a>
          </Button>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <Button asChild variant="ghost" size="icon" className="hover:bg-ink/5">
            <a href={telHref} aria-label={`Call ${business.phone}`}>
              <Phone />
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="hover:bg-ink/5 [&_svg]:size-6"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu />
          </Button>
        </div>
      </div>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent
          side="right"
          className="bg-pattern flex w-[85vw] flex-col border-none text-ink"
          onCloseAutoFocus={(event) => event.preventDefault()}
        >
          <SheetHeader>
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <SheetDescription className="sr-only">Site navigation</SheetDescription>
          </SheetHeader>
          <div className="mt-14 flex-1">
            <AppMenu orientation="vertical" onNavigate={() => setMenuOpen(false)} />
          </div>
          <div className="space-y-1 text-base">
            <a href={telHref} className="block font-semibold underline-offset-4 hover:underline">
              {business.phone}
            </a>
            <a href={business.emailHref} className="block underline-offset-4 hover:underline">
              {business.email}
            </a>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
