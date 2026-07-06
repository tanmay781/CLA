"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks } from "@/lib/site-config";
import MonogramSeal from "./MonogramSeal";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-navy-950/95 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.25)]"
          : "bg-navy-950"
      }`}
    >
      <div className="rule-gold opacity-60" />
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8">
        <Link
          href="/#top"
          className="group flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <MonogramSeal className="h-9 w-9 shrink-0 text-gold-400 transition-transform duration-700 group-hover:rotate-[25deg] xl:h-10 xl:w-10" />
          <span className="whitespace-nowrap font-display text-base tracking-wide text-cream-50 sm:text-lg xl:text-xl">
            Bhardwaj Legal
            <span className="text-gold-400"> Associates</span> (BLA)
          </span>
        </Link>

        <div className="hidden items-center gap-5 xl:flex xl:gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="link-underline whitespace-nowrap font-sans text-[12px] uppercase tracking-[0.08em] text-cream-100/90 transition-colors hover:text-gold-300"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden xl:flex">
          <Link
            href="/contact"
            className="whitespace-nowrap rounded-sm border border-gold-400 px-5 py-2 font-sans text-[12px] uppercase tracking-[0.14em] text-gold-300 transition-all duration-300 hover:bg-gold-400 hover:text-navy-950"
          >
            Reach Us
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          className="relative z-50 flex h-9 w-9 flex-col items-center justify-center gap-[6px] xl:hidden"
        >
          <span
            className={`h-[1px] w-6 bg-gold-300 transition-all duration-300 ${
              open ? "translate-y-[3.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-[1px] w-6 bg-gold-300 transition-all duration-300 ${
              open ? "-translate-y-[3.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {/* mobile menu */}
      <div
        className={`fixed inset-x-0 top-[61px] z-40 origin-top overflow-hidden bg-navy-950 transition-all duration-500 xl:hidden ${
          open ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-1 px-6 py-6">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: `${i * 40}ms` }}
              className="border-b border-navy-700 py-3 font-display text-lg text-cream-100 transition-colors hover:text-gold-300"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-4 rounded-sm bg-gold-400 px-6 py-3 text-center font-sans text-[13px] uppercase tracking-[0.16em] text-navy-950 transition-colors hover:bg-gold-300"
          >
            Reach Us
          </Link>
        </div>
      </div>
    </header>
  );
}
