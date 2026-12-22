import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";

export function SiteFooter() {
  return (
    <footer className="bg-[#0b2d32] text-white">
      <div className="container-shell grid grid-cols-2 gap-x-5 gap-y-8 py-10 sm:gap-12 sm:py-14 lg:grid-cols-[1.35fr_.65fr_.75fr_1fr] lg:py-16">
        <div className="col-span-full md:col-span-1">
          <Link href="/" className="inline-flex items-center gap-3 text-white no-underline">
            <BrandMark inverse />
            <span>
              <span className="block text-[10px] font-extrabold uppercase tracking-[0.2em] text-leaf">Ankobra</span>
              <span className="mt-1 block text-lg font-extrabold tracking-[-0.03em]">Blue Corridor</span>
            </span>
          </Link>
          <p className="mb-0 mt-5 max-w-sm text-sm leading-7 text-white/55">
            A research-first proposal to test whether useful river cargo can help fund protection, restoration and decent work—without pretending one corridor can end galamsey.
          </p>
          <p className="mb-0 mt-5 text-[11px] leading-6 text-white/35">Student-led concept by Aaron Ashong · University of Ghana · Accra</p>
        </div>

        <div>
          <h2 className="m-0 text-[10px] font-extrabold uppercase tracking-[0.16em] text-leaf">Explore</h2>
          <div className="mt-3 flex flex-col sm:mt-5 sm:gap-3">
            <Link className="flex min-h-11 items-center text-sm text-white/75 no-underline hover:text-white sm:min-h-0" href="/model">The proposed model</Link>
            <Link className="flex min-h-11 items-center text-sm text-white/75 no-underline hover:text-white sm:min-h-0" href="/admin/login">Admin console</Link>
            <Link className="flex min-h-11 items-center text-sm text-white/75 no-underline hover:text-white sm:min-h-0" href="/transition">Work & transition</Link>
            <Link className="flex min-h-11 items-center text-sm text-white/75 no-underline hover:text-white sm:min-h-0" href="/research">Phase 0 research</Link>
            <Link className="flex min-h-11 items-center text-sm text-white/75 no-underline hover:text-white sm:min-h-0" href="/events">Events & seminars</Link>
            <Link className="flex min-h-11 items-center text-sm text-white/75 no-underline hover:text-white sm:min-h-0" href="/petitions">Petitions</Link>
            <Link className="flex min-h-11 items-center text-sm text-white/75 no-underline hover:text-white sm:min-h-0" href="/evidence">Evidence & limits</Link>
            <Link className="flex min-h-11 items-center text-sm text-white/75 no-underline hover:text-white sm:min-h-0" href="/economics">Open financial model</Link>
          </div>
        </div>

        <div>
          <h2 className="m-0 text-[10px] font-extrabold uppercase tracking-[0.16em] text-leaf">Contribute</h2>
          <div className="mt-3 flex flex-col sm:mt-5 sm:gap-3">
            <Link className="flex min-h-11 items-center text-sm text-white/75 no-underline hover:text-white sm:min-h-0" href="/kinuka">Ask Kinuka · AI assistant</Link>
            <Link className="flex min-h-11 items-center text-sm text-white/75 no-underline hover:text-white sm:min-h-0" href="/voices">Share a perspective</Link>
            <Link className="flex min-h-11 items-center text-sm text-white/75 no-underline hover:text-white sm:min-h-0" href="/research#join">Offer research expertise</Link>
            <Link className="flex min-h-11 items-center text-sm text-white/75 no-underline hover:text-white sm:min-h-0" href="/economics#assumptions">Challenge an assumption</Link>
            <Link className="flex min-h-11 items-center text-sm text-white/75 no-underline hover:text-white sm:min-h-0" href="/privacy">Privacy & moderation</Link>
          </div>
        </div>

        <div className="col-span-full rounded-xl border border-white/10 bg-white/5 p-5 md:col-span-1">
          <p className="eyebrow m-0 text-leaf"><span className="size-2 rounded-full bg-leaf" /> Current status</p>
          <p className="mb-0 mt-4 text-base font-extrabold">Phase 0: research before pilot</p>
          <p className="mb-0 mt-3 text-xs leading-6 text-white/50">No funding secured, route approved or environmental benefit is claimed on this site.</p>
          <Link href="/research" className="mt-5 inline-flex items-center gap-2 text-xs font-extrabold text-leaf no-underline hover:text-white">
            See what must be proven <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-shell flex flex-col gap-3 py-5 text-[10px] leading-5 text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p className="m-0">© {new Date().getFullYear()} Ankobra Blue Corridor · A concept for research and discussion</p>
          <p className="m-0">Site imagery is AI-generated, not a record of fieldwork or operations · Financial figures are assumptions, not forecasts</p>
        </div>
      </div>
    </footer>
  );
}
