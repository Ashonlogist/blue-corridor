import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, PenLine, ShieldCheck, Users } from "lucide-react";
import { DEMO_PETITION } from "@/lib/events-petitions-data";
import { ensureDemoPetition, getPetitionBySlug, getPetitionStats } from "@/lib/events-petitions";

export const metadata: Metadata = {
  title: "Petitions",
  description: "Sign and share petitions connected to research, worker transition and accountable decision-making for the Ankobra Blue Corridor.",
};

export const dynamic = "force-dynamic";

export default async function PetitionsPage() {
  await ensureDemoPetition();
  const petition = await getPetitionBySlug(DEMO_PETITION.slug);
  const { signatureCount } = petition ? await getPetitionStats(petition.id) : { signatureCount: 0 };

  return (
    <main>
      <section className="bg-forest text-white">
        <div className="container-shell py-16 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
            <div>
              <p className="eyebrow m-0 text-leaf"><PenLine size={14} /> Petitions & public commitments</p>
              <h1 className="display-title mb-0 mt-6 text-5xl leading-[1.02] sm:text-6xl">Put your name behind the safeguards.</h1>
              <p className="mb-0 mt-6 max-w-2xl text-[15px] leading-8 text-white/60">Support a clear public ask, not a vague promise. Petition signatures are stored in the project database and shown only as shortened public names unless the signer chooses otherwise.</p>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/5 p-6">
              <ShieldCheck size={22} className="text-leaf" />
              <h2 className="mb-0 mt-4 text-lg font-extrabold">Demonstration, not government submission</h2>
              <p className="mb-0 mt-3 text-xs leading-6 text-white/55">The current petition demonstrates the workflow. It has not been sent to a government, company or traditional authority, and signing does not create a legal obligation.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream py-16 lg:py-24">
        <div className="container-shell">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow m-0 text-clay"><span className="h-px w-8 bg-clay" /> Open demonstration petition</p>
              <h2 className="display-title mb-0 mt-5 text-4xl sm:text-5xl">One clear ask. Four safeguards.</h2>
            </div>
            <p className="m-0 max-w-md text-xs leading-6 text-ink/45">A real campaign should only be launched with a confirmed recipient, a named organiser and a delivery plan.</p>
          </div>

          <article className="mt-10 grid overflow-hidden rounded-2xl border border-black/10 bg-white card-shadow lg:grid-cols-[1.1fr_.9fr]">
            <div className="p-7 sm:p-10">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-gold/15 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-wider text-[#765619]">Demonstration petition</span>
                <span className="rounded-full bg-leaf px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-wider text-forest">Open for signatures</span>
              </div>
              <h3 className="display-title mb-0 mt-6 text-4xl leading-tight">{DEMO_PETITION.title}</h3>
              <p className="mb-0 mt-5 text-sm leading-8 text-ink/60">{DEMO_PETITION.summary}</p>
              <div className="mt-7 space-y-3">
                {DEMO_PETITION.asks.map((ask) => (
                  <div key={ask} className="flex items-start gap-3">
                    <CheckCircle2 size={16} className="mt-1 shrink-0 text-forest" />
                    <p className="m-0 text-xs leading-6 text-ink/65">{ask}</p>
                  </div>
                ))}
              </div>
              <Link href={`/petitions/${DEMO_PETITION.slug}`} className="btn-primary mt-8">Read & sign <ArrowRight size={16} /></Link>
            </div>

            <div className="flex flex-col justify-center bg-forest p-7 text-white sm:p-10">
              <Users size={27} className="text-leaf" />
              <p className="display-title mb-0 mt-7 text-6xl text-leaf">{signatureCount.toLocaleString()}</p>
              <p className="mb-0 mt-2 text-sm font-bold">{signatureCount === 1 ? "person has signed" : "people have signed"}</p>
              <div className="mt-7 h-2 overflow-hidden rounded-full bg-white/15"><span className="block h-full rounded-full bg-leaf" style={{ width: `${Math.min(100, (signatureCount / DEMO_PETITION.targetCount) * 100)}%` }} /></div>
              <p className="mb-0 mt-3 text-[10px] font-bold uppercase tracking-wider text-white/45">Target · {DEMO_PETITION.targetCount.toLocaleString()} demonstration signatures</p>
              <p className="mb-0 mt-7 border-t border-white/15 pt-5 text-xs leading-6 text-white/55">Recipient named for the exercise: <strong className="text-white">{DEMO_PETITION.recipient}</strong>. No delivery has been scheduled.</p>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
