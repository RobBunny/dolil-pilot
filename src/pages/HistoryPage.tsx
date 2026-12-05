import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { applicationHistory, FURNITURE_TENDER_ID } from "../data/demo";
import { useDemo } from "../context/DemoContext";
import { useI18n } from "../i18n/LanguageContext";
import { tx } from "../lib/text";
import { Button, Card, PageHeader } from "../components/ui";

export function HistoryPage() {
  const { t, lang } = useI18n();
  const demo = useDemo();
  const navigate = useNavigate();
  useEffect(() => { document.title = `${t.history.title} · ${t.brand}`; }, [t]);
  return <div className="space-y-6">
    <PageHeader eyebrow={t.sample} title={t.history.title} lede={t.history.intro} />
    {applicationHistory.map(item => <Card key={item.id}>
      <p className="text-xs font-semibold text-brand-teal">{item.reference}</p>
      <h2 className="mt-2 text-lg font-semibold text-brand-deep">{tx(lang, item.title)}</h2>
      <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
        <div><dt className="text-slate-500">{t.history.date}</dt><dd>{item.date}</dd></div>
        <div><dt className="text-slate-500">{t.history.status}</dt><dd>{tx(lang, item.status)}</dd></div>
        <div><dt className="text-slate-500">{t.history.matched}</dt><dd>{item.matched ?? t.history.notStored}</dd></div>
        <div><dt className="text-slate-500">{t.history.unresolved}</dt><dd>{item.unresolved ?? t.history.notStored}</dd></div>
      </dl>
      <div className="mt-4">{item.reportTenderId === FURNITURE_TENDER_ID ? <Button variant="secondary" onClick={() => { demo.loadSampleReport(); navigate("/app/report"); }}>{t.actions.openReport}</Button> : <p className="text-sm text-slate-500">{t.history.unavailable}</p>}</div>
    </Card>)}
  </div>;
}
