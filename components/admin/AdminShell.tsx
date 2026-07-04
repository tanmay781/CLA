"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import MonogramSeal from "@/components/MonogramSeal";

const navItems = [
  { href: "/admin", label: "Dashboard", exact: true },
  { href: "/admin/meta", label: "Meta Tags" },
  { href: "/admin/blogs", label: "Blogs" },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen bg-cream-100">
      <aside className="hidden w-64 shrink-0 flex-col bg-navy-950 text-cream-100 sm:flex">
        <div className="flex items-center gap-3 border-b border-navy-700 px-6 py-5">
          <MonogramSeal className="h-9 w-9 text-gold-400" />
          <div>
            <p className="font-display text-base leading-tight text-cream-50">
              BLA Admin
            </p>
            <p className="text-[11px] uppercase tracking-[0.16em] text-gold-300/80">
              SEO Panel
            </p>
          </div>
        </div>

        <nav className="flex flex-1 flex-col gap-1 px-3 py-6">
          {navItems.map((item) => {
            const active = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-sm px-4 py-2.5 font-sans text-sm transition-colors ${
                  active
                    ? "bg-gold-400 text-navy-950"
                    : "text-cream-100/80 hover:bg-navy-800 hover:text-cream-50"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-navy-700 px-3 py-4">
          <Link
            href="/"
            target="_blank"
            className="block rounded-sm px-4 py-2.5 font-sans text-sm text-cream-100/70 hover:bg-navy-800 hover:text-cream-50"
          >
            View Site &#8599;
          </Link>
          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="mt-1 block w-full rounded-sm px-4 py-2.5 text-left font-sans text-sm text-cream-100/70 transition-colors hover:bg-navy-800 hover:text-gold-300 disabled:opacity-50"
          >
            {loggingOut ? "Logging out..." : "Log Out"}
          </button>
        </div>
      </aside>

      <div className="flex min-h-screen flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-navy-900/10 bg-cream-50 px-6 py-4 sm:hidden">
          <div className="flex items-center gap-2">
            <MonogramSeal className="h-7 w-7 text-gold-600" />
            <span className="font-display text-base text-navy-900">BLA Admin</span>
          </div>
          <button
            onClick={handleLogout}
            className="font-sans text-xs uppercase tracking-[0.14em] text-gold-600"
          >
            Log Out
          </button>
        </header>

        <div className="flex gap-1 overflow-x-auto border-b border-navy-900/10 bg-cream-50 px-4 py-2 sm:hidden">
          {navItems.map((item) => {
            const active = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`shrink-0 rounded-sm px-3 py-1.5 font-sans text-xs uppercase tracking-wide ${
                  active
                    ? "bg-navy-950 text-gold-300"
                    : "text-ink-700 hover:bg-cream-200"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <main className="flex-1 px-5 py-8 sm:px-10 sm:py-10">{children}</main>
      </div>
    </div>
  );
}
