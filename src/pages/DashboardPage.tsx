import { useEffect } from "react";
import { documents, FURNITURE_TENDER_ID, tenders } from "../data/demo";
import { useDemo } from "../context/DemoContext";
import { useI18n } from "../i18n/LanguageContext";
import { tx } from "../lib/text";
import { Button, Card, PageHeader, SampleScore } from "../components/ui";

export function DashboardPage() {
  const { t, lang } = useI18n();
  const demo = useDemo();
  const furniture = tenders.find((tender) => tender.id === FURNITURE_TENDER_ID)!;
  const onFile = documents.filter((document) => document.onFile).length;
  const missing = documents.length - onFile;
  const progress = [
    true,
    Boolean(demo.tenderId),
    demo.documentIds.length > 0,
    demo.verified,
  ];

  let nextTo = "/app/analysis";
  let nextLabel = t.actions.startAnalysis;
  if (demo.verified && demo.verifiedTenderId === FURNITURE_TENDER_ID) {
    nextTo = "/app/report";
    nextLabel = t.actions.viewReport;
  }

  useEffect(() => {
    document.title = `${t.nav.dashboard} · ${t.brand}`;
  }, [t.brand, t.nav.dashboard]);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={t.dashboard.eyebrow}
        title={t.dashboard.welcome}
        lede={t.dashboard.intro}
        actions={
          <>
            <Button to={nextTo}>{nextLabel}</Button>
            <Button to="/app/history" variant="secondary">{t.nav.history}</Button>
            <Button variant="secondary" onClick={demo.resetDemo}>
              {t.actions.reset}
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <p className="text-sm text-slate-500">{t.dashboard.onFile}</p>
          <p className="mt-2 text-3xl font-semibold text-brand-deep">{onFile}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">{t.dashboard.missingSlot}</p>
          <p className="mt-2 text-3xl font-semibold text-brand-deep">{missing}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">{t.dashboard.deadline}</p>
          <p className="mt-2 text-xl font-semibold text-brand-deep">{furniture.deadline}</p>
          <p className="mt-1 text-xs text-slate-500">{furniture.reference}</p>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <Card>
          <h2 className="text-lg font-semibold text-brand-deep">{t.dashboard.journey}</h2>
          <ol className="mt-4 space-y-3">
            {t.dashboard.steps.map((step, index) => (
              <li key={step} className="flex items-center gap-3 text-sm">
                <span
                  className={
                    progress[index]
                      ? "flex h-7 w-7 items-center justify-center rounded-full bg-brand-teal text-xs font-semibold text-white"
                      : "flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-500"
                  }
                >
                  {index + 1}
                </span>
                <span className={progress[index] ? "font-medium text-slate-800" : "text-slate-500"}>
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold text-brand-deep">{t.dashboard.scoreTitle}</h2>
          {demo.verified && demo.verifiedTenderId === FURNITURE_TENDER_ID ? (
            <div className="mt-4">
              <SampleScore />
              <div className="mt-4">
                <Button to="/app/report" variant="secondary">
                  {t.actions.viewReport}
                </Button>
              </div>
            </div>
          ) : (
            <p className="mt-3 text-sm leading-6 text-slate-600">
              {demo.verified ? t.dashboard.otherTender : t.dashboard.scorePending}
            </p>
          )}
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-teal">
            {t.dashboard.profileHint}
          </p>
          <h2 className="mt-2 text-lg font-semibold text-brand-deep">{demo.company.legalName}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">{demo.company.address}</p>
          <div className="mt-4">
            <Button to="/app/company" variant="secondary">
              {t.nav.company}
            </Button>
          </div>
        </Card>
        <Card>
          <h2 className="text-lg font-semibold text-brand-deep">{t.dashboard.activity}</h2>
          <ul className="mt-3 space-y-3">
            {t.dashboard.notes.map((note) => (
              <li key={note} className="text-sm leading-6 text-slate-600">
                {note}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm font-medium text-slate-800">
            {tx(lang, furniture.title)}
          </p>
        </Card>
      </div>
    </div>
  );
}
