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
      <div className="container-shell grid items-stretch gap-0 py-10 lg:grid-cols-[1.05fr_.95fr] lg:py-14">
        <section className="relative hidden overflow-hidden rounded-l-2xl lg:block">
          <Image
            src="/images/modern-dock-hub.jpg"
            alt="Concept visualisation of a modern modular river logistics hub"
            fill
            priority
            sizes="50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b2d32]/90 via-[#0b2d32]/35 to-transparent" />
          <div className="absolute inset-x-8 bottom-8 text-white">
            <p className="eyebrow m-0 text-leaf"><ShieldCheck size={14} /> Moderation console</p>
            <h1 className="display-title mb-0 mt-5 text-4xl leading-tight">Approve what is safe to publish.</h1>
            <p className="mb-0 mt-4 max-w-md text-sm leading-7 text-white/65">
              Community voices and event reports stay hidden until someone reviews them here. Every decision is written to an audit log.
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-black/10 bg-white p-7 card-shadow sm:p-10 lg:rounded-r-2xl lg:rounded-l-none">
          <Link href="/" className="inline-flex items-center gap-2 text-xs font-bold text-forest no-underline">
            <ArrowLeft size={14} /> Back to the public site
          </Link>
          <div className="mt-8">
            <span className="grid size-12 place-items-center rounded-full bg-leaf text-forest"><ShieldCheck size={23} /></span>
            <h2 className="display-title mb-0 mt-6 text-3xl sm:text-4xl">Admin sign in</h2>
            <p className="mb-0 mt-4 text-sm leading-7 text-ink/55">
              This console manages pending community voices and event submissions. It is not a public registration page.
            </p>
          </div>
          <div className="mt-8">
            <AdminLoginForm configured={configured} />
          </div>
          <div className="mt-8 rounded-xl bg-cream p-5">
            <p className="m-0 text-[10px] font-extrabold uppercase tracking-wider text-forest">Where the password lives</p>
            <p className="mb-0 mt-2 text-[11px] leading-6 text-ink/55">
              The password is the <code className="rounded bg-white px-1.5 py-0.5 font-mono">ADMIN_PASSWORD</code> environment variable. Change it there—never in the source code—and keep a separate <code className="rounded bg-white px-1.5 py-0.5 font-mono">SESSION_SECRET</code> for signing login cookies.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
