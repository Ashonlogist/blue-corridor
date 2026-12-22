import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CalendarDays, Database, Eye, FileText, LockKeyhole, MessageSquareText, PenLine, ShieldCheck, UserRoundX } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy, moderation & research ethics",
  description: "What the Blue Corridor site stores, what appears in public, and how moderation, chat and research consent work.",
};

export default function PrivacyPage() {
  return (
    <main className="bg-cream">
      <section className="border-b border-black/10 bg-white">
        <div className="container-shell max-w-4xl py-14 lg:py-20">
          <Link href="/" className="inline-flex items-center gap-2 text-xs font-bold text-forest no-underline"><ArrowLeft size={14} /> Back home</Link>
          <p className="eyebrow m-0 mt-8 text-clay"><LockKeyhole size={14} /> Privacy, moderation & research ethics</p>
          <h1 className="display-title mb-0 mt-5 text-5xl sm:text-6xl">Your information on this site.</h1>
          <p className="mb-0 mt-6 max-w-2xl text-[15px] leading-8 text-ink/55">A community comment, a petition signature and a research enquiry each use different information. Here’s what happens when you take part.</p>
        </div>
      </section>

      <section className="container-shell max-w-4xl py-12 lg:py-16">
        <div className="grid gap-5 sm:grid-cols-2">
          {[
            { icon: UserRoundX, title: "Voices without contact details", text: "The voice form does not ask for your name, email or phone number. It stores a broad region, stakeholder perspective, topic, message, reference code and moderation status." },
            { icon: Eye, title: "Pending until approved", text: "Moderators review comments and event listings. Only approved submissions appear on the public pages." },
            { icon: Database, title: "Private research enquiries", text: "The research form stores your contact details, role and area of interest for follow-up. These details stay off the public site and marketing lists." },
            { icon: ShieldCheck, title: "No advertising trackers", text: "The site uses no advertising trackers or social-media tracking pixels. Keep sensitive information out of free-text fields." },
            { icon: CalendarDays, title: "Event contact details", text: "The moderation team uses the contact email to follow up on a submission. Public event listings show the organiser and event details, never that email address." },
            { icon: PenLine, title: "Petition names are shortened", text: "The site stores the name you sign with and your optional email. You choose whether to show your first name, last initial if supplied, broad location and signing date. Your signature counts either way." },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="rounded-xl border border-black/10 bg-white p-6">
                <Icon size={21} className="text-forest" />
                <h2 className="mb-0 mt-5 text-base font-extrabold">{item.title}</h2>
                <p className="mb-0 mt-3 text-xs leading-6 text-ink/55">{item.text}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-10 rounded-2xl bg-forest p-8 text-white sm:p-10">
          <p className="eyebrow m-0 text-leaf"><MessageSquareText size={14} /> Community voice moderation</p>
          <h2 className="display-title mb-0 mt-5 text-3xl sm:text-4xl">How moderators review submissions.</h2>
          <div className="mt-7 space-y-5">
            {[
              "Submissions enter a private review queue. Keep the reference code shown after you submit a comment or event.",
              "Moderators check for identifying details, allegations, harassment, threats, spam and information that could put people or habitats at risk.",
              "Approval means a contribution meets the publication rules. Comments are the writer’s perspective; moderators do not independently verify their claims.",
            ].map((text, index) => (
              <div key={text} className="flex gap-4">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-leaf text-[10px] font-extrabold text-forest">{index + 1}</span>
                <p className="m-0 text-xs leading-6 text-white/65">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 space-y-9">
          <section>
            <h2 className="m-0 flex items-center gap-2 text-xl font-extrabold"><FileText size={19} className="text-forest" /> Information to keep off the site</h2>
            <p className="mb-0 mt-3 text-sm leading-8 text-ink/60">Use these forms for project feedback and participation. Leave out health records, ID numbers, exact addresses, allegations against identifiable people and sensitive security information. The forms do not send alerts to authorities.</p>
          </section>
          <section>
            <h2 className="m-0 text-xl font-extrabold">Chat with Kinuka</h2>
            <p className="mb-0 mt-3 text-sm leading-8 text-ink/60">The site uses your messages to answer your question and does not save them to the project database. For live replies, it sends recent messages to an AI provider. If a live reply is unavailable, Kinuka uses the project’s own pages. Keep names, contact details and exact locations out of chat.</p>
          </section>
          <section>
            <h2 className="m-0 text-xl font-extrabold">Consent for field research</h2>
            <p className="mb-0 mt-3 text-sm leading-8 text-ink/60">Registering interest allows follow-up only. Field interviews, health studies and environmental sampling require the appropriate approvals and local arrangements. Participation in research requires separate, informed consent and safeguards for children and vulnerable groups.</p>
          </section>
          <section>
            <h2 className="m-0 text-xl font-extrabold">Confidential interviews and community discussions</h2>
            <p className="mb-0 mt-3 text-sm leading-8 text-ink/60">Phase 0 would combine trusted local interviewers, journalists experienced in sensitive topics and an independent NGO. Confidential interviews, paper questionnaires and suggestion boxes can sit alongside digital tools. Separate stakeholder discussions may be safer before joint dialogue. People may be identifiable to an interviewer while remaining de-identified in shared outputs.</p>
            <p className="mb-0 mt-3 text-sm leading-8 text-ink/60">Protocols should follow Ghana’s Data Protection Act, 2012 (Act 843), local consent and safety norms, and review by an appropriate Ghanaian university ethics board and vetted local partners. Joint review may be needed where a foreign institution formally co-hosts or funds the work. Confidentiality rules must also protect interviewers, with a clear right to decline unsafe work.</p>
          </section>
          <section>
            <h2 className="m-0 text-xl font-extrabold">Signing the demonstration petition</h2>
            <p className="mb-0 mt-3 text-sm leading-8 text-ink/60">The petition records support on this site and has not been sent to a public authority. The site stores your name, region, optional town and email, display preference and signing date. If you give an email, it helps prevent a second signature with the same address. Signatures are expressions of support, not verified votes.</p>
            <p className="mb-0 mt-3 text-sm leading-8 text-ink/60">Review your details and display preference before signing. There is no self-service withdrawal form on this site.</p>
          </section>
          <section>
            <h2 className="m-0 text-xl font-extrabold">Event listings</h2>
            <p className="mb-0 mt-3 text-sm leading-8 text-ink/60">Organisers are responsible for their events; a listing does not imply project sponsorship or endorsement. Include a public source where available. Leave speakers’ and attendees’ private contact details out of the listing.</p>
          </section>
          <section>
            <h2 className="m-0 text-xl font-extrabold">Sharing research findings</h2>
            <p className="mb-0 mt-3 text-sm leading-8 text-ink/60">The research plan favours open methods and aggregate findings where lawful and safe. Interviewee identities, sensitive habitats, security arrangements and private land information need protection. Agree with communities on data ownership and access before fieldwork begins.</p>
          </section>
          <section>
            <h2 className="m-0 text-xl font-extrabold">Where to report danger</h2>
            <p className="mb-0 mt-3 text-sm leading-8 text-ink/60">For active illegal mining, contact the Environmental Protection Authority on <strong>0506 699 466</strong> or <strong>0506 694 760</strong>. Do not approach a site or confront anyone to gather information. The voices form is for feedback on the proposal, not incident response.</p>
          </section>
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href="/voices" className="btn-primary">Share a de-identified perspective</Link>
          <Link href="/research" className="btn-secondary">Read the research safeguards</Link>
        </div>
      </section>
    </main>
  );
}
