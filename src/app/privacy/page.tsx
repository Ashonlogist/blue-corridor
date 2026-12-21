import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CalendarDays, Database, Eye, FileText, LockKeyhole, MessageSquareText, PenLine, ShieldCheck, UserRoundX } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy, moderation & research ethics",
  description: "How the Ankobra Blue Corridor demonstration handles community contributions and research-interest information.",
};

export default function PrivacyPage() {
  return (
    <main className="bg-cream">
      <section className="border-b border-black/10 bg-white">
        <div className="container-shell max-w-4xl py-14 lg:py-20">
          <Link href="/" className="inline-flex items-center gap-2 text-xs font-bold text-forest no-underline"><ArrowLeft size={14} /> Back home</Link>
          <p className="eyebrow m-0 mt-8 text-clay"><LockKeyhole size={14} /> Privacy, moderation & research ethics</p>
          <h1 className="display-title mb-0 mt-5 text-5xl sm:text-6xl">Do not ask people to trade safety for participation.</h1>
          <p className="mb-0 mt-6 max-w-2xl text-[15px] leading-8 text-ink/55">This page explains what the demonstration collects, what can become public and what still needs to be put in place before a real research or public-engagement launch.</p>
        </div>
      </section>

      <section className="container-shell max-w-4xl py-12 lg:py-16">
        <div className="grid gap-5 sm:grid-cols-2">
          {[
            { icon: UserRoundX, title: "Voices without contact details", text: "The voice form does not ask for your name, email or phone number. It stores a broad region, stakeholder perspective, topic, message, reference code and moderation status." },
            { icon: Eye, title: "Pending until approved", text: "Only contributions with an approved status are returned to the public voices page. Pending or rejected contributions are not published. Approval is not fact-checking or endorsement." },
            { icon: Database, title: "Research contact kept separate", text: "Research-interest submissions store the contact and organisation details you choose to provide so the project can follow up. They are not displayed publicly or added to a marketing list." },
            { icon: ShieldCheck, title: "No advertising trackers", text: "This demonstration does not add advertising trackers, public analytics dashboards or social-media tracking pixels. Do not include sensitive information in free-text fields." },
            { icon: CalendarDays, title: "Event contacts are moderated privately", text: "Event submissions store a contact email for follow-up. Only approved event details are published; the contact email is never returned by the public events API." },
            { icon: PenLine, title: "Petition names are shortened", text: "The full signature and optional email stay in the database. Public lists show a first name and last initial, broad location and date unless the signer hides their name. Signatures remain counted either way." },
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
          <h2 className="display-title mb-0 mt-5 text-3xl sm:text-4xl">Publication is a human decision, not an automatic feed.</h2>
          <div className="mt-7 space-y-5">
            {[
              "Contributions are stored as pending by default. There is no automatic publication or automated fact-checking.",
              "Moderators should remove personal identifiers, allegations against identifiable people, harassment, threats, spam and information that could enable harm.",
              "An approved contribution remains a community perspective. It should not be cited as independent evidence of illegality, environmental damage or public opinion.",
              "The demonstration has no public moderation interface. A production version needs secure role-based access, an audit log, retention rules and a monitored contact for corrections or deletion.",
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
            <h2 className="m-0 flex items-center gap-2 text-xl font-extrabold"><FileText size={19} className="text-forest" /> Demonstration limits</h2>
            <p className="mb-0 mt-3 text-sm leading-8 text-ink/60">This is a student-led project website, not a government portal, secure whistleblowing service, emergency hotline or funded research programme. Do not submit high-risk allegations, health records, exact home addresses or sensitive security information. A monitored privacy contact, retention schedule, deletion process and safeguarding protocol must be established before a public launch.</p>
          </section>
          <section>
            <h2 className="m-0 text-xl font-extrabold">Research ethics are a separate gate</h2>
            <p className="mb-0 mt-3 text-sm leading-8 text-ink/60">Registering interest does not enrol anyone in research. Field interviews, health research, environmental sampling and work involving children or vulnerable groups require appropriate institutional approval, informed consent, safeguarding and local partnership. No personal health data should be collected through this website.</p>
          </section>
          <section>
            <h2 className="m-0 text-xl font-extrabold">Safe dialogue is more than an anonymous form</h2>
            <p className="mb-0 mt-3 text-sm leading-8 text-ink/60">Phase 0 would combine trusted local interviewers, journalists experienced in sensitive topics and an independent NGO. Confidential interviews, paper questionnaires and suggestion boxes can sit alongside digital tools. Separate stakeholder discussions may be safer before joint dialogue. People may be identifiable to an interviewer while remaining de-identified in shared outputs.</p>
            <p className="mb-0 mt-3 text-sm leading-8 text-ink/60">Protocols should follow Ghana’s Data Protection Act, 2012 (Act 843), local consent and safety norms, and review by an appropriate Ghanaian university ethics board and vetted local partners. Joint review may be needed where a foreign institution formally co-hosts or funds the work. Confidentiality rules must also protect interviewers, with a clear right to decline unsafe work.</p>
          </section>
          <section>
            <h2 className="m-0 text-xl font-extrabold">Petition signatures are not official votes</h2>
            <p className="mb-0 mt-3 text-sm leading-8 text-ink/60">The current petition is a demonstration and has not been delivered to a public authority. The project stores the full name, optional email, broad region, optional general locality, display preference and timestamp. An email unique to each petition reduces accidental duplicate signatures, but does not verify identity, citizenship, residence or eligibility to vote. Never enter a Ghana Card number, home address or other sensitive identifier.</p>
            <p className="mb-0 mt-3 text-sm leading-8 text-ink/60">Before a real campaign, the organiser must publish a named recipient, delivery plan, retention period and correction or withdrawal contact. A production signature service also needs rate limiting, abuse controls and a secure moderation interface.</p>
          </section>
          <section>
            <h2 className="m-0 text-xl font-extrabold">Event listing is not endorsement</h2>
            <p className="mb-0 mt-3 text-sm leading-8 text-ink/60">Events are pending until approved, and a public listing does not mean that the Blue Corridor organised, funded or endorses the event. Submitters provide a private moderation email and a public source where available. Do not include the personal contact details of speakers or attendees without their consent.</p>
          </section>
          <section>
            <h2 className="m-0 text-xl font-extrabold">Open data has boundaries</h2>
            <p className="mb-0 mt-3 text-sm leading-8 text-ink/60">The research proposal favours open methods and aggregated findings where lawful and safe. It does not support publishing interviewee identities, sensitive habitats, security arrangements, private land information or data that could help illegal operators avoid enforcement. Data ownership and community access should be agreed before fieldwork begins.</p>
          </section>
          <section>
            <h2 className="m-0 text-xl font-extrabold">Incident reporting belongs with the authorities</h2>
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
