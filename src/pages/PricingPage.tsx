import { useEffect } from "react";
import { pricingPlans, sdgPoints } from "../data/demo";
import { useI18n } from "../i18n/LanguageContext";
import { tx } from "../lib/text";
import { Card, PageHeader } from "../components/ui";

export function PricingPage() {
  const { t, lang } = useI18n();

  useEffect(() => {
    document.title = `${t.pricing.title} · ${t.brand}`;
  }, [t.brand, t.pricing.title]);

  return (
    <div className="space-y-6">
      <PageHeader eyebrow={t.proposed} title={t.pricing.title} lede={t.pricing.intro} />
      <p className="text-sm font-medium text-amber-900">{t.noPayment}</p>

      <div className="grid gap-4 lg:grid-cols-3">
        {pricingPlans.map((plan) => (
          <Card
            key={plan.id}
            className={plan.featured ? "border-2 border-brand-teal" : undefined}
          >
            <h2 className="text-lg font-semibold text-brand-deep">{tx(lang, plan.name)}</h2>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-brand-deep">
              {tx(lang, plan.price)}
            </p>
            <p className="text-sm text-slate-500">{tx(lang, plan.cadence)}</p>
            <p className="mt-3 text-sm leading-6 text-slate-600">{tx(lang, plan.audience)}</p>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-700">
              {plan.points.map((point) => (
                <li key={point.en}>{tx(lang, point)}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      <Card>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-teal">
          {t.pricing.sdgEyebrow}
        </p>
        <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-start">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-brand-deep text-2xl font-semibold text-white">
            8
          </div>
          <div>
            <h2 className="text-xl font-semibold text-brand-deep">{t.pricing.sdgHeading}</h2>
            <p className="mt-2 text-sm text-slate-500">
              {t.pricing.category}: {t.category}
            </p>
            <ul className="mt-4 space-y-3">
              {sdgPoints.map((point) => (
                <li key={point.en} className="text-sm leading-6 text-slate-700">
                  {tx(lang, point)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
