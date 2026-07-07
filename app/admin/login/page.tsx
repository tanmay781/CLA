"use client";

import { Suspense, useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import MonogramSeal from "@/components/MonogramSeal";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Login failed.");
      }

      const from = searchParams.get("from");
      router.push(from && from.startsWith("/admin") ? from : "/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed.");
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-navy-950 px-6">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center text-center">
          <MonogramSeal className="h-14 w-14 text-gold-400" />
          <h1 className="mt-5 font-display text-2xl text-cream-50">
            SEO Admin Panel
          </h1>
          <p className="mt-1 font-sans text-xs uppercase tracking-[0.2em] text-gold-300">
            CaseCraft Law Associates (CLA)
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-10 space-y-5">
          <div>
            <label
              htmlFor="username"
              className="font-sans text-xs uppercase tracking-[0.18em] text-gold-300"
            >
              Username
            </label>
            <input
              id="username"
              type="text"
              required
              autoFocus
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-2 w-full border-0 border-b border-cream-100/25 bg-transparent py-2.5 font-sans text-[15px] text-cream-50 focus:border-gold-400 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="font-sans text-xs uppercase tracking-[0.18em] text-gold-300"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 w-full border-0 border-b border-cream-100/25 bg-transparent py-2.5 font-sans text-[15px] text-cream-50 focus:border-gold-400 focus:outline-none"
            />
          </div>

          {error && <p className="font-sans text-sm text-red-400">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-sm bg-gold-400 px-8 py-3.5 font-sans text-[13px] uppercase tracking-[0.18em] text-navy-950 transition-colors duration-300 hover:bg-gold-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
