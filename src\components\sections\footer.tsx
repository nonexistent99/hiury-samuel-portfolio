import Link from "next/link";

import { navItems } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="section-shell flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <Link href="#inicio" className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-[8px] border border-white/10 bg-white/[0.055] font-display text-sm font-black text-white">
            HB
          </span>
          <div>
            <p className="font-display text-sm font-semibold text-white">
              Hiury Samuel Brandão
            </p>
            <p className="mt-1 text-xs text-white/42">
              IA, marketing e operações digitais.
            </p>
          </div>
        </Link>

        <nav className="flex flex-wrap gap-x-4 gap-y-2">
          {navItems.map((item) => (
            <Link
              className="text-sm text-white/48 transition-colors hover:text-white"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
