"use client";

import { useEffect, useState } from "react";

type PageMetaKey = "global" | "/" | "/contact" | "/blog";

type PageMetaEntry = {
  title: string;
  description: string;
  keywords: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
};

const TABS: { key: PageMetaKey; label: string; hint: string }[] = [
  {
    key: "global",
    label: "Global Defaults",
    hint: "Used as the fallback for the whole site and the title suffix template.",
  },
  { key: "/", label: "Home Page", hint: "Meta tags for the homepage (/)." },
  { key: "/contact", label: "Reach Us Page", hint: "Meta tags for /contact." },
  {
    key: "/blog",
    label: "Blog Index",
    hint: "Meta tags for the /blog listing page.",
  },
];

const EMPTY: PageMetaEntry = {
  title: "",
  description: "",
  keywords: "",
  ogTitle: "",
  ogDescription: "",
  ogImage: "",
};

export default function MetaTagsEditor() {
  const [activeTab, setActiveTab] = useState<PageMetaKey>("global");
  const [data, setData] = useState<Record<PageMetaKey, PageMetaEntry> | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "error"; text: string } | null>(
    null
  );

  useEffect(() => {
    fetch("/api/admin/meta")
      .then((res) => res.json())
      .then((json) => setData(json))
      .finally(() => setLoading(false));
  }, []);

  function updateField(field: keyof PageMetaEntry, value: string) {
    setData((prev) =>
      prev
        ? {
            ...prev,
            [activeTab]: { ...prev[activeTab], [field]: value },
          }
        : prev
    );
  }

  async function handleSave() {
    if (!data) return;
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch("/api/admin/meta", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: activeTab, entry: data[activeTab] }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Could not save.");
      }
      setMessage({ type: "ok", text: "Saved successfully." });
    } catch (err) {
      setMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Could not save.",
      });
    } finally {
      setSaving(false);
    }
  }

  if (loading || !data) {
    return <p className="font-sans text-sm text-ink-700">Loading...</p>;
  }

  const entry = data[activeTab] || EMPTY;
  const activeTabInfo = TABS.find((t) => t.key === activeTab)!;

  return (
    <div>
      <div className="flex flex-wrap gap-2 border-b border-navy-900/10 pb-4">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => {
              setActiveTab(tab.key);
              setMessage(null);
            }}
            className={`rounded-sm px-4 py-2 font-sans text-xs uppercase tracking-[0.12em] transition-colors ${
              activeTab === tab.key
                ? "bg-navy-950 text-gold-300"
                : "bg-cream-100 text-ink-700 hover:bg-cream-200"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <p className="mt-4 font-sans text-sm text-ink-700">{activeTabInfo.hint}</p>

      <div className="mt-6 max-w-2xl space-y-5">
        <Field
          label="Meta Title"
          value={entry.title}
          onChange={(v) => updateField("title", v)}
          maxLength={70}
        />
        <Field
          label="Meta Description"
          value={entry.description}
          onChange={(v) => updateField("description", v)}
          textarea
          maxLength={200}
        />
        <Field
          label="Keywords (comma separated)"
          value={entry.keywords}
          onChange={(v) => updateField("keywords", v)}
        />
        <Field
          label="Open Graph Title"
          value={entry.ogTitle}
          onChange={(v) => updateField("ogTitle", v)}
        />
        <Field
          label="Open Graph Description"
          value={entry.ogDescription}
          onChange={(v) => updateField("ogDescription", v)}
          textarea
        />
        <Field
          label="Open Graph Image URL"
          value={entry.ogImage}
          onChange={(v) => updateField("ogImage", v)}
        />

        {message && (
          <p
            className={`font-sans text-sm ${
              message.type === "error" ? "text-red-700" : "text-green-700"
            }`}
          >
            {message.text}
          </p>
        )}

        <button
          onClick={handleSave}
          disabled={saving}
          className="rounded-sm bg-navy-950 px-7 py-3 font-sans text-xs uppercase tracking-[0.16em] text-cream-50 transition-colors hover:bg-gold-400 hover:text-navy-950 disabled:opacity-60"
        >
          {saving ? "Saving..." : `Save ${activeTabInfo.label}`}
        </button>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  textarea,
  maxLength,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  textarea?: boolean;
  maxLength?: number;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label className="font-sans text-xs uppercase tracking-[0.16em] text-gold-600">
          {label}
        </label>
        {maxLength && (
          <span className="font-sans text-[11px] text-ink-700/50">
            {value.length}/{maxLength}
          </span>
        )}
      </div>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
          maxLength={maxLength}
          className="mt-1.5 w-full resize-none border border-navy-900/15 bg-cream-50 px-3 py-2 font-sans text-sm text-navy-900 focus:border-gold-500 focus:outline-none"
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          maxLength={maxLength}
          className="mt-1.5 w-full border border-navy-900/15 bg-cream-50 px-3 py-2 font-sans text-sm text-navy-900 focus:border-gold-500 focus:outline-none"
        />
      )}
    </div>
  );
}
