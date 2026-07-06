"use client";

import { useState, type FormEvent } from "react";
import { areasOfLaw } from "@/lib/site-config";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      areaOfLaw: (form.elements.namedItem("areaOfLaw") as HTMLSelectElement)
        .value,
      description: (
        form.elements.namedItem("description") as HTMLTextAreaElement
      ).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-3 border border-gold-400/40 bg-cream-100 px-8 py-14 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-400 text-gold-600">
          &#10003;
        </span>
        <h3 className="font-display text-2xl text-navy-900">
          Thank you for reaching out
        </h3>
        <p className="max-w-sm font-sans text-sm text-ink-700">
          Your enquiry has been received. Advocate Tanmay Bhardwaj&rsquo;s
          office will get in touch with you shortly.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-3 font-sans text-xs uppercase tracking-[0.18em] text-gold-600 link-underline"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label
          htmlFor="name"
          className="font-sans text-xs uppercase tracking-[0.2em] text-gold-600"
        >
          Full Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          placeholder="Your name"
          className="mt-2 w-full border-0 border-b border-navy-900/25 bg-transparent py-2.5 font-sans text-[15px] text-navy-900 placeholder:text-ink-700/40 focus:border-gold-500 focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="phone"
          className="font-sans text-xs uppercase tracking-[0.2em] text-gold-600"
        >
          Phone Number
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          pattern="[0-9+\s-]{7,15}"
          placeholder="+91 98765 43210"
          className="mt-2 w-full border-0 border-b border-navy-900/25 bg-transparent py-2.5 font-sans text-[15px] text-navy-900 placeholder:text-ink-700/40 focus:border-gold-500 focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="areaOfLaw"
          className="font-sans text-xs uppercase tracking-[0.2em] text-gold-600"
        >
          Area of Law
        </label>
        <select
          id="areaOfLaw"
          name="areaOfLaw"
          required
          defaultValue=""
          className="mt-2 w-full border-0 border-b border-navy-900/25 bg-transparent py-2.5 font-sans text-[15px] text-navy-900 focus:border-gold-500 focus:outline-none"
        >
          <option value="" disabled>
            Select matter type
          </option>
          {areasOfLaw.map((area) => (
            <option key={area} value={area}>
              {area}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="description"
          className="font-sans text-xs uppercase tracking-[0.2em] text-gold-600"
        >
          Brief Description
        </label>
        <textarea
          id="description"
          name="description"
          required
          rows={4}
          placeholder="Briefly describe your legal matter..."
          className="mt-2 w-full resize-none border-0 border-b border-navy-900/25 bg-transparent py-2.5 font-sans text-[15px] text-navy-900 placeholder:text-ink-700/40 focus:border-gold-500 focus:outline-none"
        />
      </div>

      {status === "error" && (
        <p className="font-sans text-sm text-red-700">{errorMsg}</p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-sm bg-navy-950 px-8 py-4 font-sans text-[13px] uppercase tracking-[0.18em] text-cream-50 shadow-[0_10px_28px_-10px_rgba(7,15,28,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-400 hover:text-navy-950 hover:shadow-[0_10px_28px_-10px_rgba(199,160,92,0.55)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
      >
        {status === "submitting" ? "Sending..." : "Submit Enquiry"}
      </button>
    </form>
  );
}
