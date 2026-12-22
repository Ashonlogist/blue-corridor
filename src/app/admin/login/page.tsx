import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { AdminLoginForm } from "@/components/admin-login-form";
import { isAdminAuthenticated, isPasswordConfigured } from "@/lib/admin-session";

export const metadata: Metadata = {
  title: "Admin sign in",
  description: "Moderation console for the Ankobra Blue Corridor website.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  if (await isAdminAuthenticated()) redirect("/admin");

  const configured = isPasswordConfigured();

  return (
    <main className="min-h-[calc(100vh-112px)] bg-cream">
      <div className="container-shell grid grid-cols-1 items-stretch gap-0 py-6 sm:py-10 lg:grid-cols-[1.05fr_.95fr] lg:py-14">
        <section className="relative hidden overflow-hidden rounded-l-2xl lg:block">
          <Image
            src="/images/modern-dock-hub.jpg"
            alt="AI-generated concept of a two-storey timber-screened cargo hall overlooking a river berth"
            fill
            priority
            sizes="50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b2d32]/90 via-[#0b2d32]/35 to-transparent" />
          <div className="absolute inset-x-8 bottom-8 text-white">
            <p className="eyebrow m-0 text-leaf"><ShieldCheck size={14} /> Moderation console</p>
            <p className="display-title mb-0 mt-5 text-4xl leading-tight">Approve what is safe to publish.</p>
            <p className="mb-0 mt-4 max-w-md text-sm leading-7 text-white/65">
              Community voices and event reports stay hidden until someone reviews them here. Every decision is written to an audit log.
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-black/10 bg-white p-5 card-shadow sm:p-10 lg:rounded-r-2xl lg:rounded-l-none">
          <Link href="/" className="inline-flex items-center gap-2 text-xs font-bold text-forest no-underline">
            <ArrowLeft size={14} /> Back to the public site
          </Link>
          <div className="mt-8">
            <span className="grid size-12 place-items-center rounded-full bg-leaf text-forest"><ShieldCheck size={23} /></span>
            <h1 className="display-title mb-0 mt-6 text-3xl sm:text-4xl">Admin sign in</h1>
            <p className="mb-0 mt-4 text-sm leading-7 text-ink/55">
              This console manages pending community voices and event submissions. It is not a public registration page.
            </p>
          </div>
          <div className="mt-8">
            <AdminLoginForm configured={configured} />
          </div>
        </section>
      </div>
    </main>
  );
}
