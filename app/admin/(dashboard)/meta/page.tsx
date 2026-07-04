import MetaTagsEditor from "@/components/admin/MetaTagsEditor";

export default function AdminMetaPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="font-display text-3xl text-navy-900">Meta Tags</h1>
      <p className="mt-2 font-sans text-sm text-ink-700">
        Control how each page appears in Google search results and when
        shared on social media.
      </p>
      <div className="mt-8">
        <MetaTagsEditor />
      </div>
    </div>
  );
}
