import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";

export function SiteFooter() {
  return (
    <footer className="bg-[#0b2d32] text-white">
      <div className="container-shell grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.35fr_.65fr_.75fr_1fr] lg:py-16">
        <div>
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
          <div className="mt-5 flex flex-col gap-3">
            <Link className="text-sm text-white/60 no-underline hover:text-white" href="/model">The proposed model</Link>
            <Link className="text-sm text-white/60 no-underline hover:text-white" href="/admin/login">Admin console</Link>
            <Link className="text-sm text-white/60 no-underline hover:text-white" href="/transition">Work & transition</Link>
            <Link className="text-sm text-white/60 no-underline hover:text-white" href="/research">Phase 0 research</Link>
            <Link className="text-sm text-white/60 no-underline hover:text-white" href="/events">Events & seminars</Link>
            <Link className="text-sm text-white/60 no-underline hover:text-white" href="/petitions">Petitions</Link>
            <Link className="text-sm text-white/60 no-underline hover:text-white" href="/evidence">Evidence & limits</Link>
            <Link className="text-sm text-white/60 no-underline hover:text-white" href="/economics">Open financial model</Link>
          </div>
        </div>

        <div>
          <h2 className="m-0 text-[10px] font-extrabold uppercase tracking-[0.16em] text-leaf">Contribute</h2>
          <div className="mt-5 flex flex-col gap-3">
            <Link className="text-sm text-white/60 no-underline hover:text-white" href="/kinuka">Ask Kinuka · AI assistant</Link>
            <Link className="text-sm text-white/60 no-underline hover:text-white" href="/voices">Share a perspective</Link>
            <Link className="text-sm text-white/60 no-underline hover:text-white" href="/research#join">Offer research expertise</Link>
            <Link className="text-sm text-white/60 no-underline hover:text-white" href="/economics#assumptions">Challenge an assumption</Link>
            <Link className="text-sm text-white/60 no-underline hover:text-white" href="/privacy">Privacy & moderation</Link>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-5">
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
          <p className="m-0">Concept images are illustrative · Financial figures are assumptions, not forecasts</p>
        </div>
      </div>
    </footer>
  );
}
