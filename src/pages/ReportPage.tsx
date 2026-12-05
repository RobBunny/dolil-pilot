import { useEffect, useState } from "react";
import { ClipboardCheck } from "lucide-react";
import {
  documents,
  findings,
  FURNITURE_TENDER_ID,
  sampleScore,
  tenders,
  type Finding,
  type EvidenceRef,
  type FindingStatus,
} from "../data/demo";
import { DocumentPreview } from "../components/DocumentPreview";
import { useDemo } from "../context/DemoContext";
import { useI18n } from "../i18n/LanguageContext";
import { tx } from "../lib/text";
import { Button, Card, EmptyState, PageHeader, SampleScore, StatusBadge } from "../components/ui";

const filters: Array<FindingStatus | "all"> = [
  "all",
  "matched",
  "missing",
  "mismatch",
  "inconsistent",
  "review",
];

export function ReportPage() {
  const { t, lang } = useI18n();
  const demo = useDemo();
  const [filter, setFilter] = useState<FindingStatus | "all">("all");
  const [openIds, setOpenIds] = useState<string[]>(["solvency", "experience", "address"]);

  useEffect(() => {
    document.title = `${t.report.title} · ${t.brand}`;
  }, [t.brand, t.report.title]);

  const showReport = demo.verified && demo.verifiedTenderId === FURNITURE_TENDER_ID;
  const furniture = tenders.find((tender) => tender.id === FURNITURE_TENDER_ID)!;

  if (!demo.verified) {
    return (
      <div className="space-y-6">
        <PageHeader title={t.report.title} lede={t.report.intro} />
        <EmptyState
          icon={ClipboardCheck}
          title={t.report.emptyTitle}
          body={t.report.emptyBody}
          action={<Button to="/app/analysis">{t.actions.startAnalysis}</Button>}
        />
      </div>
    );
  }

  if (!showReport) {
    return (
      <div className="space-y-6">
        <PageHeader title={t.report.title} lede={t.report.intro} />
        <EmptyState
          icon={ClipboardCheck}
          title={t.report.otherTitle}
          body={t.report.otherBody}
          action={<Button to="/app/analysis">{t.actions.changeTender}</Button>}
        />
      </div>
    );
  }

  const visible = findings.filter((finding) => filter === "all" || finding.status === filter);
  const selected = documents.filter((document) => demo.verifiedDocumentIds.includes(document.id));

  function toggle(id: string) {
    setOpenIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={furniture.reference}
        title={t.report.title}
        lede={t.report.intro}
        actions={<Button to="/app/form">{t.actions.viewForm}</Button>}
      />

      <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950">
        {t.report.disclaimer}
      </p>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <Card>
          <p className="text-sm font-medium text-slate-500">{t.report.checks}</p>
          <div className="mt-3">
            <SampleScore large />
          </div>
        </Card>
        <Card>
          <h2 className="text-sm font-semibold text-brand-deep">{t.report.legend}</h2>
          <dl className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
            <Count label={t.status.matched} value={sampleScore.matched} />
            <Count label={t.status.missing} value={sampleScore.missing} />
            <Count label={t.status.mismatch} value={sampleScore.mismatch} />
            <Count label={t.status.inconsistent} value={sampleScore.inconsistent} />
            <Count label={t.status.review} value={sampleScore.review} />
          </dl>
        </Card>
      </div>

      <Card>
        <h2 className="text-base font-semibold text-brand-deep">{t.report.included}</h2>
        {selected.length === 0 ? (
          <p className="mt-2 text-sm text-slate-600">{t.report.noSelection}</p>
        ) : (
          <ul className="mt-3 flex flex-wrap gap-2">
            {selected.map((document) => (
              <li
                key={document.id}
                className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-800"
              >
                {tx(lang, document.name)}
              </li>
            ))}
          </ul>
        )}
      </Card>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label={t.report.filter} className="flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
              className={
                filter === item
                  ? "min-h-11 rounded-lg bg-brand-deep px-3 text-sm font-semibold text-white"
                  : "min-h-11 rounded-lg bg-white px-3 text-sm font-semibold text-slate-700 ring-1 ring-slate-200"
              }
            >
              {item === "all" ? t.report.all : t.status[item]}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" onClick={() => setOpenIds(findings.map((finding) => finding.id))}>
            {t.actions.expandAll}
          </Button>
          <Button variant="ghost" onClick={() => setOpenIds([])}>
            {t.actions.collapseAll}
          </Button>
        </div>
      </div>

      {visible.length === 0 ? (
        <EmptyState icon={ClipboardCheck} title={t.report.none} body={t.report.intro} />
      ) : (
        <div className="space-y-3">
          {visible.map((finding) => (
            <FindingPanel
              key={finding.id}
              finding={finding}
              open={openIds.includes(finding.id)}
              onToggle={() => toggle(finding.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function Count({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <dt className="text-slate-500">{label}</dt>
      <dd className="text-xl font-semibold text-brand-deep">{value}</dd>
    </div>
  );
}

function FindingPanel({
  finding,
  open,
  onToggle,
}: {
  finding: Finding;
  open: boolean;
  onToggle: () => void;
}) {
  const { t, lang } = useI18n();
  const [evidence, setEvidence] = useState<EvidenceRef | null>(null);
  const preview = documents.find(d => d.id === evidence?.documentId);
  const panelId = `finding-${finding.id}`;
  return (
    <article className="rounded-2xl border border-slate-200 bg-white shadow-card">
      <h3>
        <button
          type="button"
          className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span>
            <StatusBadge status={finding.status} />
            <span className="mt-2 block text-base font-semibold text-brand-deep">
              {tx(lang, finding.title)}
            </span>
            <span className="mt-1 block text-sm leading-6 text-slate-600">
              {tx(lang, finding.summary)}
            </span>
          </span>
          <span className="text-sm font-semibold text-brand-teal">{open ? "–" : "+"}</span>
        </button>
      </h3>
      {open ? (
        <div id={panelId} className="space-y-4 border-t border-slate-100 px-5 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
              {t.report.requirement}
            </p>
            <p className="mt-1 text-sm leading-6 text-slate-800">{tx(lang, finding.requirement)}</p>
          </div>
          {finding.comparison ? <dl className="grid gap-3 sm:grid-cols-2">{finding.comparison.map(item => <div key={item.label.en} className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm"><dt className="font-semibold">{tx(lang, item.label)}</dt><dd className="mt-2">{tx(lang, item.value)}</dd></div>)}</dl> : null}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
              {t.report.evidence}
            </p>
            {finding.evidence.length === 0 ? (
              <p className="mt-2 rounded-xl bg-rose-50 px-3 py-3 text-sm leading-6 text-rose-950">
                {finding.emptyNote ? tx(lang, finding.emptyNote) : t.report.noSelection}
              </p>
            ) : (
              <ul className="mt-2 space-y-2">
                {finding.evidence.map((item) => (
                  <li
                    key={`${item.documentId}-${item.pages}-${item.excerpt.en}`}
                    className="rounded-xl bg-slate-50 px-3 py-3 text-sm"
                  >
                    <button type="button" onClick={() => setEvidence(item)} className="text-left font-semibold text-brand-teal underline underline-offset-4">
                      {tx(lang, item.documentName)} · {t.report.pages} {item.pages}
                    </button>
                    <p className="mt-1 leading-6 text-slate-700">{tx(lang, item.excerpt)}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="rounded-xl border border-teal-100 bg-teal-50/60 px-3 py-3">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-teal-900">
              {t.report.action}
            </p>
            <p className="mt-1 text-sm leading-6 text-slate-800">{tx(lang, finding.action)}</p>
          </div>
        </div>
      ) : null}
      {preview && evidence ? <DocumentPreview document={preview} marks={evidence.marks} pages={evidence.pages} onClose={() => setEvidence(null)} /> : null}
    </article>
  );
}
