import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { documents, tenders } from "../data/demo";
import { useDemo } from "../context/DemoContext";
import { useI18n } from "../i18n/LanguageContext";
import { tx } from "../lib/text";
import { Button, Card, PageHeader } from "../components/ui";

export function AnalysisPage() {
  const { t, lang } = useI18n();
  const demo = useDemo();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [stage, setStage] = useState(0);
  const [running, setRunning] = useState(false);
  const selectedTender = tenders.find(item => item.id === demo.tenderId);
  const selectedDocs = documents.filter(item => demo.documentIds.includes(item.id));
  const allSelected = selectedDocs.length === documents.filter(item => item.onFile).length;
  useEffect(() => { document.title = `${t.analysis.title} · ${t.brand}`; }, [t]);
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      if (stage < 5) setStage(stage + 1);
      else { demo.markVerified(); navigate("/app/report"); }
    }, stage === 5 ? 500 : 650);
    return () => window.clearTimeout(timer);
  }, [running, stage, demo, navigate]);
  return <div className="space-y-6">
    <PageHeader eyebrow={t.sample} title={t.analysis.title} lede={t.analysis.intro} />
    <fieldset disabled={running} className="space-y-6">
      <ol className="grid grid-cols-3 gap-2">{t.analysis.steps.map((label, index) => <li key={label}><button type="button" disabled={index > step} aria-current={index === step ? "step" : undefined} onClick={() => setStep(index)} className={`h-full w-full rounded-xl border p-3 text-left text-sm font-semibold ${index === step ? "border-brand-teal bg-white text-brand-deep" : "border-slate-200 text-slate-500"}`}>{index + 1} · {label}</button></li>)}</ol>
      {running ? <Card>
        <h2 className="font-semibold text-brand-deep">{t.analysis.simTitle}</h2>
        <p className="mt-2 text-sm text-slate-600">{t.analysis.simNote}</p>
        <progress className="mt-4 h-3 w-full accent-teal-600" max={5} value={stage} aria-label={t.analysis.simTitle} />
        <p role="status" className="mt-2 font-semibold">{stage * 20}% · {stage < 5 ? t.analysis.stages[stage] : (lang === "en" ? "Complete" : "সম্পন্ন")}</p>
        <ol className="mt-4 space-y-2 text-sm">{t.analysis.stages.map((label, index) => <li key={label} className={index < stage ? "text-teal-800" : "text-slate-500"}>{index < stage ? "✓" : index + 1} · {label}</li>)}</ol>
      </Card> : null}
      {step === 0 ? <div className="space-y-4">
        <h2 className="font-semibold">{t.analysis.selectTender}</h2>
        <div className="grid gap-4 lg:grid-cols-2">{tenders.map(tender => <Card key={tender.id}>
          <label className="flex items-start gap-3"><input className="mt-1 h-4 w-4" type="radio" name="tender" disabled={!tender.hasReport} checked={demo.tenderId === tender.id} onChange={() => demo.setTenderId(tender.id)} /><span><span className="text-xs text-brand-teal">{tender.reference}</span><span className="mt-2 block font-semibold text-brand-deep">{tx(lang, tender.title)}</span><span className="mt-2 block text-sm text-slate-600">{tx(lang, tender.summary)}</span></span></label>
          <p className="mt-3 text-sm font-semibold">{tender.hasReport ? t.status.reportIncluded : t.status.reportAbsent}</p>
          <p className="mt-2 text-sm">{t.dashboard.deadline}: {tender.deadline}</p>
          <details className="mt-3 text-sm"><summary className="cursor-pointer font-semibold">{t.analysis.requirements}</summary><ul className="mt-2 list-disc space-y-2 pl-5">{tender.requirements.map(item => <li key={item.id}>{tx(lang, item.text)}</li>)}</ul></details>
        </Card>)}</div>
        <Button disabled={!selectedTender?.hasReport} onClick={() => setStep(1)}>{t.next}</Button>
      </div> : null}
      {step === 1 ? <div className="space-y-4">
        <h2 className="font-semibold">{t.analysis.selectDocs}</h2>
        <div className="flex flex-wrap gap-2"><Button variant="secondary" onClick={demo.selectAllOnFile}>{t.actions.selectAll}</Button><Button variant="ghost" onClick={demo.clearDocuments}>{t.actions.clear}</Button></div>
        {documents.map(item => <label key={item.id} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4"><input type="checkbox" className="mt-1 h-4 w-4" disabled={!item.onFile} checked={demo.documentIds.includes(item.id)} onChange={() => demo.toggleDocument(item.id)} /><span><span className="block font-semibold">{tx(lang, item.name)}</span><span className="mt-1 block text-sm leading-6 text-slate-600">{item.onFile ? tx(lang, item.summary) : t.analysis.missingDisabled}</span></span></label>)}
        <p className="text-sm text-slate-600">{t.analysis.needDocs}</p>
        <div className="flex gap-2"><Button variant="secondary" onClick={() => setStep(0)}>{t.back}</Button><Button disabled={!allSelected} onClick={() => setStep(2)}>{t.next}</Button></div>
      </div> : null}
      {step === 2 ? <div className="space-y-4">
        <h2 className="font-semibold">{t.analysis.review}</h2><p className="text-sm text-slate-600">{t.analysis.reviewIntro}</p>
        <Card><h3 className="font-semibold">{selectedTender ? tx(lang, selectedTender.title) : ""}</h3><p className="mt-2 text-sm">{t.analysis.selectedCount}: {selectedDocs.length}</p><ul className="mt-3 divide-y">{selectedDocs.map(item => <li key={item.id} className="py-3 text-sm"><p className="font-semibold">{tx(lang, item.name)} · {t.vault.pages}: {item.pages}</p><p className="mt-1 leading-6 text-slate-600">{tx(lang, item.summary)}</p></li>)}</ul></Card>
        <p className="text-sm text-slate-600">{t.analysis.runHint}</p>
        <div className="flex flex-wrap gap-2"><Button variant="secondary" onClick={() => setStep(1)}>{t.back}</Button><Button disabled={!allSelected || !selectedTender?.hasReport} onClick={() => { setStage(0); setRunning(true); }}>{t.actions.run}</Button></div>
      </div> : null}
    </fieldset>
  </div>;
}
