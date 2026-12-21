"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle, Sparkles } from "lucide-react";

/**
 * Persistent launcher so the assistant is reachable from every public page.
 * Hidden on the assistant page itself and on the admin console.
 */
export function KinukaLauncher() {
  const pathname = usePathname() ?? "/";
  if (pathname.startsWith("/kinuka") || pathname.startsWith("/admin")) return null;

  return (
    <Link
      href="/kinuka"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-forest px-4 py-3 text-xs font-extrabold text-white shadow-[0_12px_30px_rgba(11,45,50,0.35)] transition-transform hover:-translate-y-0.5"
      aria-label="Ask Kinuka, the project AI assistant"
    >
      <span className="grid size-6 place-items-center rounded-full bg-leaf text-forest">
        <Sparkles size={13} />
      </span>
      <span className="hidden sm:inline">Ask Kinuka</span>
      <MessageCircle size={15} className="text-white/60 sm:hidden" />
    </Link>
  );
}
