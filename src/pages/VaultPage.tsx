import { useEffect, useMemo, useState } from "react";
import { Lock, Search } from "lucide-react";
import { documents, type SampleDocument } from "../data/demo";
import { DocumentPreview } from "../components/DocumentPreview";
import { useI18n } from "../i18n/LanguageContext";
import { tx } from "../lib/text";
import { Button, Card, EmptyState, PageHeader } from "../components/ui";

type Filter = "all" | "onfile" | "missing";

export function VaultPage() {
  const { t, lang } = useI18n();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [openDoc, setOpenDoc] = useState<SampleDocument | null>(null);

  useEffect(() => {
    document.title = `${t.vault.title} · ${t.brand}`;
  }, [t.brand, t.vault.title]);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return documents.filter((document) => {
      const haystack = `${document.name.en} ${document.name.bn} ${document.kind.en} ${document.kind.bn}`.toLowerCase();
      const matchesQuery = needle.length === 0 || haystack.includes(needle);
      const matchesFilter =
        filter === "all" ||
        (filter === "onfile" && document.onFile) ||
        (filter === "missing" && !document.onFile);
      return matchesQuery && matchesFilter;
    });
  }, [filter, query]);

  return (
    <div className="space-y-6">
      <PageHeader eyebrow={t.sample} title={t.vault.title} lede={t.vault.intro} />

      <div className="flex gap-3 rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-4">
        <Lock className="mt-0.5 h-5 w-5 shrink-0 text-slate-500" aria-hidden="true" />
        <div>
          <h2 className="text-sm font-semibold text-brand-deep">{t.vault.uploadTitle}</h2>
          <p className="mt-1 text-sm leading-6 text-slate-600">{t.vault.uploadBody}</p>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <label className="block w-full max-w-md text-sm font-medium text-slate-800">
          {t.vault.search}
          <span className="relative mt-1 block">
            <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" aria-hidden="true" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t.vault.searchPlaceholder}
              className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm"
            />
          </span>
        </label>
        <div role="group" aria-label={t.vault.filters} className="flex flex-wrap gap-2">
          {(
            [
              ["all", t.vault.all],
              ["onfile", t.vault.onFile],
              ["missing", t.vault.missing],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
              className={
                filter === id
                  ? "min-h-11 rounded-lg bg-brand-deep px-3 text-sm font-semibold text-white"
                  : "min-h-11 rounded-lg bg-white px-3 text-sm font-semibold text-slate-700 ring-1 ring-slate-200"
              }
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <EmptyState icon={Search} title={t.vault.empty} body={t.vault.intro} />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {visible.map((document) => (
            <Card key={document.id} className={document.onFile ? "" : "border-dashed"}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-teal">
                    {tx(lang, document.kind)}
                  </p>
                  <h2 className="mt-1 text-lg font-semibold text-brand-deep">
                    {tx(lang, document.name)}
                  </h2>
                </div>
                <span
                  className={
                    document.onFile
                      ? "rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-900"
                      : "rounded-full bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-900"
                  }
                >
                  {document.onFile ? t.status.onFile : t.status.notOnFile}
                </span>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">{tx(lang, document.summary)}</p>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-slate-500">{t.vault.pages}</dt>
                  <dd className="font-medium">{document.pages}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">{t.vault.updated}</dt>
                  <dd className="font-medium">{document.updated}</dd>
                </div>
              </dl>
              <p className="mt-3 text-xs leading-5 text-slate-500">
                {t.vault.issuer}: {tx(lang, document.issuer)}
              </p>
              <div className="mt-4">
                {document.onFile ? (
                  <Button variant="secondary" onClick={() => setOpenDoc(document)}>
                    {t.actions.viewSample}
                  </Button>
                ) : (
                  <p className="text-sm leading-6 text-slate-600">{t.vault.missingBody}</p>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}

      {openDoc ? (
        <DocumentPreview document={openDoc} onClose={() => setOpenDoc(null)} />
      ) : null}
    </div>
  );
}
