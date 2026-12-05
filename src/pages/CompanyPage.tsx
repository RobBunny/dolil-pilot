import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { companyFacts, initialCompany, type CompanyProfile } from "../data/demo";
import { useDemo } from "../context/DemoContext";
import { useI18n } from "../i18n/LanguageContext";
import { tx } from "../lib/text";
import { Button, Card, PageHeader } from "../components/ui";

export function CompanyPage() {
  const { t, lang } = useI18n();
  const { company, updateCompany, resetCompany } = useDemo();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<CompanyProfile>(company);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    document.title = `${t.company.title} · ${t.brand}`;
  }, [t.brand, t.company.title]);

  useEffect(() => {
    if (!editing) setDraft(company);
  }, [company, editing]);

  function save(event: FormEvent) {
    event.preventDefault();
    if (!draft.address.trim() || !draft.phone.trim() || !draft.email.trim()) {
      setError(t.company.required);
      setSaved(false);
      return;
    }
    updateCompany({
      address: draft.address.trim(),
      phone: draft.phone.trim(),
      email: draft.email.trim(),
      proprietor: draft.proprietor.trim() || company.proprietor,
    });
    setError("");
    setSaved(true);
    setEditing(false);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={t.fictional}
        title={t.company.title}
        lede={t.company.intro}
        actions={
          editing ? null : (
            <Button
              variant="secondary"
              onClick={() => {
                setSaved(false);
                setEditing(true);
              }}
            >
              {t.actions.edit}
            </Button>
          )
        }
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="text-lg font-semibold text-brand-deep">{t.company.identity}</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <Fact label={t.company.legalName} value={company.legalName} />
            <Fact label={t.company.district} value={companyFacts.district} />
            <Fact label={t.company.established} value={companyFacts.established} />
            <Fact label={t.company.employees} value={companyFacts.employees} />
            <Fact label={t.company.sectors} value={tx(lang, companyFacts.sectors)} />
          </dl>
          <p className="mt-4 text-sm leading-6 text-slate-600">{tx(lang, companyFacts.summary)}</p>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold text-brand-deep">{t.company.registrations}</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <Fact label={t.company.licence} value={companyFacts.tradeLicence} />
            <Fact label={t.company.tin} value={companyFacts.tin} />
            <Fact label={t.company.bin} value={companyFacts.bin} />
          </dl>
          <p className="mt-4 text-xs leading-5 text-slate-500">{t.company.readOnly}</p>
        </Card>
      </div>

      <Card>
        <h2 className="text-lg font-semibold text-brand-deep">{t.company.contact}</h2>
        {editing ? (
          <form className="mt-4 grid gap-4 sm:grid-cols-2" onSubmit={save}>
            <p className="text-sm text-amber-900 sm:col-span-2">{lang === "en" ? "Use fictional contact details only. Changes stay in this session and do not change the predefined report." : "শুধু কাল্পনিক যোগাযোগের তথ্য ব্যবহার করুন। পরিবর্তন এই সেশনেই থাকে এবং আগে থেকে লেখা প্রতিবেদন বদলায় না।"}</p>
            <Field label={t.company.address}>
              <textarea
                value={draft.address}
                onChange={(event) => setDraft({ ...draft, address: event.target.value })}
                rows={3}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </Field>
            <Field label={t.company.proprietor}>
              <input
                value={draft.proprietor}
                onChange={(event) => setDraft({ ...draft, proprietor: event.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </Field>
            <Field label={t.company.phone}>
              <input
                type="tel"
                value={draft.phone}
                onChange={(event) => setDraft({ ...draft, phone: event.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </Field>
            <Field label={t.company.email}>
              <input
                type="email"
                value={draft.email}
                onChange={(event) => setDraft({ ...draft, email: event.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </Field>
            {error ? (
              <p role="alert" className="text-sm font-medium text-rose-800 sm:col-span-2">
                {error}
              </p>
            ) : null}
            <div className="flex flex-wrap gap-2 sm:col-span-2">
              <Button type="submit">{t.save}</Button>
              <Button
                variant="secondary"
                onClick={() => {
                  setDraft(company);
                  setEditing(false);
                  setError("");
                }}
              >
                {t.cancel}
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  resetCompany();
                  setDraft(initialCompany);
                  setEditing(false);
                  setSaved(false);
                  setError("");
                }}
              >
                {t.actions.restore}
              </Button>
            </div>
          </form>
        ) : (
          <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
            <Fact label={t.company.address} value={company.address} />
            <Fact label={t.company.proprietor} value={company.proprietor} />
            <Fact label={t.company.phone} value={company.phone} />
            <Fact label={t.company.email} value={company.email} />
          </dl>
        )}
        {saved && !editing ? (
          <p role="status" className="mt-4 text-sm font-medium text-emerald-900">
            {t.company.saved}
          </p>
        ) : null}
      </Card>
    </div>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-slate-500">{label}</dt>
      <dd className="mt-0.5 font-medium text-slate-900">{value}</dd>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block text-sm font-medium text-slate-800">
      {label}
      {children}
    </label>
  );
}
