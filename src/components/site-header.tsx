"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { BrandMark } from "@/components/brand-mark";

const NAV_ITEMS = [
  { href: "/model", label: "The model" },
  { href: "/transition", label: "Work & transition" },
  { href: "/research", label: "Research first" },
  { href: "/kinuka", label: "Kinuka", accent: true },
  { href: "/events", label: "Events" },
  { href: "/petitions", label: "Petitions" },
  { href: "/economics", label: "Open model" },
  { href: "/voices", label: "Voices" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-[#0b2d32] text-white">
        <div className="container-shell flex min-h-9 items-center justify-between gap-4 text-[10px] font-bold tracking-wide">
          <p className="m-0 text-white/65">Concept under research · No boats, docks or cargo service operating</p>
          <Link href="/research#gates" className="hidden shrink-0 items-center gap-1 text-leaf no-underline hover:text-white sm:inline-flex">
            See the decision gates <ArrowRight size={11} />
          </Link>
        </div>
      </div>
      <div className="border-b border-black/10 bg-cream/95 backdrop-blur-xl">
        <div className="container-shell flex h-[76px] items-center justify-between">
          <Link href="/" className="flex items-center gap-3 text-ink no-underline" onClick={() => setOpen(false)}>
            <BrandMark />
            <span>
              <span className="block text-[11px] font-extrabold uppercase leading-none tracking-[0.22em] text-clay">Ankobra</span>
              <span className="mt-1.5 block text-[17px] font-extrabold leading-none tracking-[-0.03em]">Blue Corridor</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-5 xl:flex" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              const accent = "accent" in item && item.accent;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-7 text-[11px] font-bold no-underline transition-colors ${active ? "text-forest" : accent ? "text-clay hover:text-forest" : "text-ink/60 hover:text-forest"}`}
                >
                  {accent && <Sparkles size={11} className="mr-1 inline -translate-y-px" />}
                  {item.label}
                  {active && <span className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-forest" />}
                </Link>
              );
            })}
          </nav>

          <Link href="/research#join" className="btn-primary hidden !min-h-11 !px-4 !text-xs xl:inline-flex">
            Join the research <ArrowRight size={15} />
          </Link>

          <button
            type="button"
            className="grid size-11 place-items-center rounded-lg border border-black/15 bg-transparent text-ink xl:hidden"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-b border-black/10 bg-cream px-4 pb-6 pt-2 shadow-xl xl:hidden">
          <nav className="container-shell flex flex-col" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="border-b border-black/10 py-4 text-base font-bold text-ink no-underline">
                {item.label}
              </Link>
            ))}
            <Link href="/research#join" onClick={() => setOpen(false)} className="btn-primary mt-5 w-full">
              Join the research <ArrowRight size={17} />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
