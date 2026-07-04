"use client";

import { useState, type FormEvent } from "react";

export default function ChangePasswordForm() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "success" | "error">(
    "idle"
  );
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("saving");
    setMessage("");

    try {
      const res = await fetch("/api/admin/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Could not update password.");
      }

      setStatus("success");
      setMessage("Password updated.");
      setCurrentPassword("");
      setNewPassword("");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Could not update password.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="font-sans text-xs uppercase tracking-[0.16em] text-gold-600">
          Current Password
        </label>
        <input
          type="password"
          required
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          className="mt-1.5 w-full border-0 border-b border-navy-900/25 bg-transparent py-2 font-sans text-sm text-navy-900 focus:border-gold-500 focus:outline-none"
        />
      </div>
      <div>
        <label className="font-sans text-xs uppercase tracking-[0.16em] text-gold-600">
          New Password
        </label>
        <input
          type="password"
          required
          minLength={8}
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className="mt-1.5 w-full border-0 border-b border-navy-900/25 bg-transparent py-2 font-sans text-sm text-navy-900 focus:border-gold-500 focus:outline-none"
        />
      </div>

      {message && (
        <p
          className={`font-sans text-sm ${
            status === "error" ? "text-red-700" : "text-green-700"
          }`}
        >
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "saving"}
        className="rounded-sm bg-navy-950 px-6 py-2.5 font-sans text-xs uppercase tracking-[0.16em] text-cream-50 transition-colors hover:bg-gold-400 hover:text-navy-950 disabled:opacity-60"
      >
        {status === "saving" ? "Saving..." : "Update Password"}
      </button>
    </form>
  );
}
