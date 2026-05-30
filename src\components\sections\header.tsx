"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { navItems } from "@/lib/site";
import { cn } from "@/lib/utils";

type HeaderProps = {
  calBookingUrl: string | null;
};

export function Header({ calBookingUrl }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setHasScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const ctaHref = calBookingUrl ?? "#contato";

  return (
    <header
      className={cn(
        "fixed left-0 right-0 top-0 z-50 transition-all duration-300",
        hasScrolled
          ? "border-b border-white/10 bg-[#02050b]/78 shadow-[0_14px_48px_rgba(0,0,0,0.28)] backdrop-blur-2xl"
          : "bg-transparent",
      )}
    >
      <div className="section-shell flex h-20 items-center justify-between">
        <Link href="#inicio" className="group flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-[8px] border border-sky-300/22 bg-white/[0.055] font-display text-sm font-black text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] transition-colors group-hover:border-sky-300/45">
            HB
          </span>
          <span className="hidden font-display text-sm font-semibold text-white/88 sm:block">
            Hiury Samuel
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              href={item.href}
              key={item.href}
              className="rounded-[8px] px-3 py-2 text-sm font-medium text-white/62 transition-colors hover:bg-white/[0.055] hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button asChild>
            <Link href={ctaHref}>
              Agendar conversa
              <ArrowUpRight />
            </Link>
          </Button>
        </div>

        <Button
          variant="secondary"
          size="icon"
          className="lg:hidden"
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X /> : <Menu />}
        </Button>
      </div>

      {isOpen && (
        <div className="border-t border-white/10 bg-[#02050b]/95 px-5 pb-5 backdrop-blur-2xl lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 pt-2">
            {navItems.map((item) => (
              <Link
                href={item.href}
                key={item.href}
                onClick={() => setIsOpen(false)}
                className="rounded-[8px] px-3 py-3 text-sm font-medium text-white/72 hover:bg-white/[0.06] hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <Button asChild className="mt-3 w-full">
              <Link href={ctaHref} onClick={() => setIsOpen(false)}>
                Agendar conversa
                <ArrowUpRight />
              </Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
