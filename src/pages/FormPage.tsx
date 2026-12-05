import { useEffect } from "react";
import { Printer } from "lucide-react";
import { companyFacts, FURNITURE_TENDER_ID, tenders } from "../data/demo";
import { useDemo } from "../context/DemoContext";
import { useI18n } from "../i18n/LanguageContext";
import { Button, PageHeader, StatusBadge } from "../components/ui";

export function FormPage() {
  const { t } = useI18n();
  const { company, verified, verifiedTenderId } = useDemo();
  const furniture = tenders.find((tender) => tender.id === FURNITURE_TENDER_ID)!;
  const flagsOn = verified && verifiedTenderId === FURNITURE_TENDER_ID;

  useEffect(() => {
    document.title = `${t.form.title} · ${t.brand}`;
  }, [t.brand, t.form.title]);

  return (
    <div className="space-y-6">
      <div className="no-print">
        <PageHeader
          eyebrow={t.sample}
          title={t.form.title}
          lede={t.form.intro}
          actions={
            <Button variant="secondary" onClick={() => window.print()}>
              <Printer className="h-4 w-4" aria-hidden="true" />
              {t.actions.print}
            </Button>
          }
        />
      </div>

      {!flagsOn ? (
        <p className="no-print rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-700">
          {t.form.locked}{" "}
          <Button to="/app/analysis" variant="ghost" className="px-2">
            {t.actions.startAnalysis}
          </Button>
        </p>
      ) : null}

      <article className="print-sheet relative overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-card">
        <div className="pointer-events-none absolute right-6 top-24 rotate-[-18deg] text-5xl font-semibold tracking-widest text-rose-700/10">
          {t.form.watermark}
        </div>
        <header className="border-b border-slate-200 bg-brand-deep px-6 py-5 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-100">
            {t.form.notSubmitted}
          </p>
          <h2 className="mt-1 text-2xl font-semibold">{t.form.sheetTitle}</h2>
          <p className="mt-2 text-sm text-white/80">
            {furniture.reference} · {furniture.deadline}
          </p>
        </header>

        <div className="space-y-6 px-6 py-6">
          <p className="text-xs leading-5 text-slate-500">{t.notice}</p>

          <section>
            <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-brand-teal">
              {t.form.bidder}
            </h3>
            <dl className="mt-3 grid gap-4 text-sm sm:grid-cols-2">
              <Field label={t.company.legalName} value={company.legalName} />
              <Field label={t.company.proprietor} value={company.proprietor} />
              <Field label={t.company.address} value={company.address} />
              <Field label={t.company.phone} value={company.phone} />
              <Field label={t.company.email} value={company.email} />
              <Field label={t.company.district} value={companyFacts.district} />
            </dl>
            {flagsOn ? (
              <p className="mt-3 border-l-4 border-amber-500 pl-3 text-sm leading-6 text-amber-950">
                <StatusBadge status="inconsistent" />
                <span className="mt-2 block">{t.form.addressNote}</span>
              </p>
            ) : null}
          </section>

          <section>
            <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-brand-teal">
              {t.form.documents}
            </h3>
            <dl className="mt-3 grid gap-4 text-sm sm:grid-cols-3">
              <Field label={t.company.licence} value={companyFacts.tradeLicence} />
              <Field label={t.company.tin} value={companyFacts.tin} />
              <Field label={t.company.bin} value={companyFacts.bin} />
            </dl>
            {flagsOn ? (
              <p className="mt-3 text-sm text-emerald-900">{t.status.matched}</p>
            ) : null}
          </section>

          <section className={flagsOn ? "border-l-4 border-orange-500 pl-3" : ""}>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-brand-teal">
                {t.form.experience}
              </h3>
              {flagsOn ? <StatusBadge status="mismatch" /> : null}
            </div>
            <p className="mt-2 text-sm leading-6 text-slate-800">{t.form.experienceValue}</p>
          </section>

          <section className={flagsOn ? "border-l-4 border-rose-500 pl-3" : ""}>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-brand-teal">
                {t.form.solvency}
              </h3>
              {flagsOn ? <StatusBadge status="missing" /> : null}
            </div>
            <p className="mt-2 text-sm leading-6 text-slate-800">{t.form.solvencyValue}</p>
          </section>

          <section className={flagsOn ? "border-l-4 border-sky-500 pl-3" : ""}>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-brand-teal">
                {t.form.signatory}
              </h3>
              {flagsOn ? <StatusBadge status="review" /> : null}
            </div>
            <p className="mt-2 text-sm leading-6 text-slate-800">{t.form.signatoryValue}</p>
          </section>

          <section>
            <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-brand-teal">
              {t.form.declaration}
            </h3>
            <label className="mt-3 flex items-start gap-3 text-sm leading-6 text-slate-700">
              <input type="checkbox" disabled defaultChecked={false} className="mt-1 h-4 w-4" />
              <span>{t.form.declarationBody}</span>
            </label>
          </section>
        </div>
      </article>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-slate-500">{label}</dt>
      <dd className="mt-0.5 font-medium text-slate-900">{value}</dd>
    </div>
  );
}
