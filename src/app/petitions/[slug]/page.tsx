import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Users } from "lucide-react";
import { PetitionSignatureForm } from "@/components/petition-signature-form";
import { DEMO_PETITION } from "@/lib/events-petitions-data";
import { ensureDemoPetition, getPetitionBySlug, getPetitionStats, getPublicSignatures } from "@/lib/events-petitions";
import { formatDate } from "@/lib/project-data";

export const metadata: Metadata = {
  title: "Research before pilot petition",
  description: "Read and sign the demonstration petition for research, worker transition and community oversight before any Ankobra Blue Corridor pilot.",
};

export const dynamic = "force-dynamic";

export default async function PetitionDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  await ensureDemoPetition();
  const petition = await getPetitionBySlug(slug);
  if (!petition) notFound();

  const [{ signatureCount }, signatures] = await Promise.all([
    getPetitionStats(petition.id),
    getPublicSignatures(petition.id),
  ]);

  const asks = slug === DEMO_PETITION.slug ? DEMO_PETITION.asks : [];

  return (
    <main className="bg-cream">
      <section className="border-b border-black/10 bg-white">
        <div className="container-shell py-10 lg:py-14">
          <Link href="/petitions" className="inline-flex items-center gap-2 text-xs font-bold text-forest no-underline"><ArrowLeft size={14} /> All petitions</Link>
          <div className="mt-7 flex flex-wrap gap-3">
            <span className="rounded-full bg-gold/15 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-wider text-[#765619]">{petition.status === "demo" ? "Demonstration petition" : petition.status}</span>
            <span className="rounded-full bg-leaf px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-wider text-forest">Open for signatures</span>
          </div>
          <h1 className="display-title mb-0 mt-5 max-w-4xl text-4xl leading-[1.08] sm:text-5xl">{petition.title}</h1>
          <p className="mb-0 mt-5 text-xs font-bold uppercase tracking-wider text-ink/40">Addressed for the exercise to {petition.recipient}</p>
        </div>
      </section>

      <section className="container-shell grid items-start gap-8 py-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:py-14">
        <div className="space-y-8">
          <article className="rounded-2xl border border-black/10 bg-white p-7 sm:p-9">
            <p className="eyebrow m-0 text-clay">The statement</p>
            <p className="mb-0 mt-5 text-lg leading-9 text-ink/75">“{petition.statement}”</p>
            {asks.length > 0 && (
              <div className="mt-8 border-t border-black/10 pt-7">
                <h2 className="m-0 text-lg font-extrabold">The four asks</h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {asks.map((ask, index) => (
                    <div key={ask} className="flex items-start gap-3 rounded-xl bg-cream p-4">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-forest text-[9px] font-extrabold text-white">{index + 1}</span>
                      <p className="m-0 text-xs leading-6 text-ink/65">{ask}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </article>

          <article className="rounded-2xl bg-forest p-7 text-white sm:p-9">
            <div className="flex items-end justify-between gap-5">
              <div>
                <p className="eyebrow m-0 text-leaf"><Users size={14} /> Public signature count</p>
                <p className="display-title mb-0 mt-4 text-6xl text-leaf">{signatureCount.toLocaleString()}</p>
              </div>
              <p className="mb-1 text-xs font-bold text-white/50">Target {petition.targetCount.toLocaleString()}</p>
            </div>
            <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/15"><span className="block h-full rounded-full bg-leaf" style={{ width: `${Math.min(100, (signatureCount / petition.targetCount) * 100)}%` }} /></div>
            <p className="mb-0 mt-5 text-xs leading-6 text-white/55">The count includes signatures whose names are hidden. No email address, full signature or exact home address is public.</p>
          </article>

          <section>
            <div className="flex items-end justify-between gap-4">
              <h2 className="m-0 text-xl font-extrabold">Recent public names</h2>
              <p className="m-0 text-[10px] text-ink/40">Shortened for privacy</p>
            </div>
            {signatures.length > 0 ? (
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {signatures.map((signature) => (
                  <div key={signature.id} className="flex items-center gap-3 rounded-xl border border-black/10 bg-white p-4">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-leaf text-xs font-extrabold text-forest">{signature.displayName.slice(0, 1)}</span>
                    <div>
                      <p className="m-0 text-xs font-extrabold">{signature.displayName}</p>
                      <p className="mb-0 mt-1 text-[10px] text-ink/40">{signature.locality ? `${signature.locality}, ` : ""}{signature.region} · {formatDate(signature.createdAt.toISOString())}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-5 rounded-xl border border-dashed border-black/20 bg-white px-6 py-10 text-center">
                <CheckCircle2 size={27} className="mx-auto text-forest/35" />
                <p className="mb-0 mt-4 text-sm font-extrabold">No public names yet</p>
                <p className="mx-auto mb-0 mt-2 max-w-sm text-xs leading-6 text-ink/45">Be the first to sign. You can keep your name off the public list while still adding to the count.</p>
              </div>
            )}
          </section>
        </div>

        <aside className="lg:sticky lg:top-32">
          <PetitionSignatureForm slug={petition.slug} initialCount={signatureCount} targetCount={petition.targetCount} />
        </aside>
      </section>
    </main>
  );
}
