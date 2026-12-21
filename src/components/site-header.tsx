"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, Sparkles, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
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
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const dismissOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", dismissOutside);
    return () => document.removeEventListener("pointerdown", dismissOutside);
  }, [open]);

  return (
    <header
      ref={header}
      className="sticky top-0 z-50"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="bg-[#0b2d32] text-white">
        <div className="container-shell flex min-h-7 items-center justify-between gap-4 text-[10px] font-bold tracking-wide sm:min-h-9">
          <p className="m-0 text-white/75">
            <span className="sm:hidden">Research proposal · No operating service</span>
            <span className="hidden sm:inline">Concept under research · No boats, docks or cargo service operating</span>
          </p>
          <Link href="/research#gates" className="hidden shrink-0 items-center gap-1 text-leaf no-underline hover:text-white sm:inline-flex">
            See the decision gates <ArrowRight size={11} />
          </Link>
        </div>
      </div>
      <div className="border-b border-black/10 bg-cream/95 backdrop-blur-xl">
        <div className="container-shell flex h-16 items-center justify-between sm:h-[76px]">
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
                  aria-current={active ? "page" : undefined}
                  className={`relative py-7 text-[11px] font-bold no-underline transition-colors ${active ? "text-forest" : accent ? "text-clay hover:text-forest" : "text-ink/60 hover:text-forest"}`}
                >
                  {accent && <Sparkles size={11} className="mr-1 inline -translate-y-px" />}
                  {item.label}
                  {active && <span className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-forest" />}
                </Link>
              );
            })}
          </nav>

          <div className="hidden xl:block">
            <Link href="/research#join" className="btn-primary !min-h-11 !px-4 !text-xs">
              Join the research <ArrowRight size={15} />
            </Link>
          </div>

          <div className="flex items-center gap-2 xl:hidden">
            {pathname !== "/kinuka" && !pathname.startsWith("/admin") && (
              <Link href="/kinuka#chat" onClick={() => setOpen(false)} aria-label="Ask Kinuka, the project AI assistant" className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-forest px-2.5 text-xs font-bold text-white no-underline sm:hidden">
                <Sparkles size={14} /> Kinuka
              </Link>
            )}
            <button
              type="button"
              ref={toggle}
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg border border-forest/25 px-2 text-xs font-bold text-forest sm:px-3"
              aria-controls="mobile-navigation"
              aria-label={open ? "Close navigation" : "Open navigation"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={20} /> : <Menu size={20} />} <span className="hidden sm:inline">{open ? "Close" : "Menu"}</span>
            </button>
          </div>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        hidden={!open}
        aria-label="Mobile navigation"
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain border-b border-black/10 bg-cream shadow-xl sm:max-h-[calc(100dvh-7.125rem)] xl:hidden"
      >
        <div className="container-shell grid grid-cols-2 gap-2 py-4 sm:grid-cols-4">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center rounded-lg border border-forest/15 bg-white px-3 text-sm font-bold text-forest no-underline aria-[current=page]:bg-leaf"
            >
              {item.label}
            </Link>
          ))}
          <Link href="/research#join" onClick={() => setOpen(false)} className="btn-primary col-span-full mt-1">
            Join the research <ArrowRight size={17} />
          </Link>
        </div>
      </nav>
    </header>
  );
}
