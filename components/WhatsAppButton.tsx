"use client";

import { siteConfig } from "@/lib/site-config";

export default function WhatsAppButton() {
  const href = `https://wa.me/${siteConfig.phoneRaw}?text=${encodeURIComponent(
    siteConfig.whatsappMessage
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-transform duration-300 hover:scale-110 sm:bottom-8 sm:right-8"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-70 animate-ping" />
      <svg
        viewBox="0 0 32 32"
        className="relative h-7 w-7 text-white"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16.04 3.2C9.03 3.2 3.34 8.88 3.34 15.9c0 2.53.73 4.89 2 6.88L3.2 28.8l6.2-1.98a12.6 12.6 0 0 0 6.64 1.9c7 0 12.7-5.68 12.7-12.7 0-3.4-1.33-6.6-3.72-9C22.65 4.53 19.44 3.2 16.04 3.2Zm0 23.16c-2.08 0-4.1-.56-5.87-1.62l-.42-.25-4.36 1.39 1.42-4.24-.28-.43a10.42 10.42 0 0 1-1.63-5.61c0-5.8 4.72-10.5 10.55-10.5 2.82 0 5.46 1.1 7.45 3.08a10.4 10.4 0 0 1 3.09 7.42c0 5.8-4.73 10.5-10.55 10.76Zm5.8-7.86c-.32-.16-1.9-.94-2.19-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-1.87-.93-3.1-1.67-4.33-3.78-.33-.56.33-.52.94-1.73.1-.21.05-.4-.04-.56-.1-.16-.72-1.73-.99-2.37-.26-.63-.53-.55-.72-.56h-.62c-.21 0-.55.08-.85.4-.29.32-1.12 1.1-1.12 2.67 0 1.57 1.15 3.09 1.31 3.3.16.21 2.2 3.37 5.34 4.6 2.64 1.04 3.18.83 3.75.77.58-.05 1.9-.77 2.16-1.52.27-.75.27-1.4.19-1.52-.08-.13-.29-.21-.61-.37Z" />
      </svg>
    </a>
  );
}
