import type { SampleDocument } from "../data/demo";
import { useI18n } from "../i18n/LanguageContext";
import { tx } from "../lib/text";
import { Modal } from "./ui";

export function DocumentPreview({ document, marks = [], pages, onClose }: {
  document: SampleDocument; marks?: string[]; pages?: string; onClose: () => void;
}) {
  const { t, lang } = useI18n();
  return <Modal title={tx(lang, document.name)} onClose={onClose}>
    <p className="font-semibold text-rose-700">{lang === "en" ? "SYNTHETIC DEMONSTRATION — NOT A REAL DOCUMENT" : "কাল্পনিক প্রদর্শনী — এটি প্রকৃত নথি নয়"}</p>
    <p className="mt-2 text-sm text-slate-500">{t.report.pages}: {pages ?? document.pages}</p>
    <div className="mt-3 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6">
      {document.preview.map(line => <p key={line.en} className={line.mark && marks.includes(line.mark) ? "rounded border-l-4 border-brand-teal bg-teal-100 p-2 font-medium" : ""}>{tx(lang, line)}</p>)}
    </div>
  </Modal>;
}
