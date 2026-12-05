import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { pricingPlans, sampleScore, sdgPoints } from "../data/demo";
import { useI18n } from "../i18n/LanguageContext";
import { tx } from "../lib/text";
import { LanguageToggle } from "../components/LanguageToggle";
import { Logo } from "../components/Logo";
import { Button, PrototypeNotice, SampleScore, StatusBadge } from "../components/ui";
import type { FindingStatus } from "../data/demo";

const sectionLinks = [
  ["problem", "problem"],
  ["users", "users"],
  ["features", "features"],
  ["how", "how"],
  ["pricing", "pricing"],
  ["sdg", "sdg"],
] as const;

const previewStatuses: FindingStatus[] = [
  "matched",
  "missing",
  "mismatch",
  "inconsistent",
  "review",
];

export function LandingPage() {
  const { t, lang } = useI18n();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.title = `${t.brand} — ${t.tagline}`;
  }, [t.brand, t.tagline]);

  function scrollTo(id: string) {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="min-h-screen bg-brand-canvas">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link to="/" aria-label={t.brand}>
            <Logo />
          </Link>
          <nav aria-label={t.nav.primary} className="hidden items-center gap-1 lg:flex">
            {sectionLinks.map(([id, key]) => (
              <button
                key={id}
                type="button"
                onClick={() => scrollTo(id)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-brand-deep"
              >
                {t.nav[key]}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <Button to="/app" className="hidden sm:inline-flex">
              {t.actions.launch}
            </Button>
            <Button to="/app" className="px-3 sm:hidden">
              {t.actions.demoShort}
            </Button>
            <button
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg text-brand-deep lg:hidden"
              aria-label={open ? t.nav.closeMenu : t.nav.menu}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {open ? (
          <div className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden">
            <div className="flex flex-col">
              {sectionLinks.map(([id, key]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => scrollTo(id)}
                  className="min-h-11 rounded-lg px-2 text-left text-sm font-medium text-slate-700"
                >
                  {t.nav[key]}
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </header>

      <PrototypeNotice />

      <main id="main" tabIndex={-1}>
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:py-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-teal">
              {t.landing.eyebrow}
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-brand-deep sm:text-5xl">
              {t.tagline}
            </h1>
            <p className="mt-4 text-lg font-medium leading-7 text-slate-800">{t.fullTitle}</p>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">{t.landing.lede}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/app">{t.actions.launch}</Button>
              <Button variant="secondary" onClick={() => scrollTo("how")}>
                {t.actions.how}
              </Button>
            </div>
            <p className="mt-6 max-w-xl text-sm leading-6 text-slate-500">{t.ecosystem}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-teal">
                  {t.sample}
                </p>
                <h2 className="mt-1 text-base font-semibold text-brand-deep">
                  DEMO-EGP-2026-OF-0142
                </h2>
              </div>
              <SampleScore />
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {previewStatuses.map((status) => (
                <li key={status}>
                  <StatusBadge status={status} />
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              {sampleScore.passed} / {sampleScore.total}
            </p>
          </div>
        </section>

        <section id="problem" className="scroll-mt-24 border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <h2 className="text-2xl font-semibold text-brand-deep sm:text-3xl">
              {t.landing.problemTitle}
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
              {t.landing.problemBody}
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {t.landing.pains.map((pain) => (
                <article key={pain.title} className="rounded-2xl border border-slate-200 bg-brand-canvas p-5">
                  <h3 className="text-base font-semibold text-brand-deep">{pain.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{pain.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="users" className="scroll-mt-24">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 sm:px-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
            <div>
              <h2 className="text-2xl font-semibold text-brand-deep sm:text-3xl">
                {t.landing.usersTitle}
              </h2>
              <p className="mt-3 text-base leading-7 text-slate-600">{t.landing.usersBody}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {["Office furniture", "Stationery", "Computer equipment", "General goods"].map(
                  (item) => (
                    <li
                      key={item}
                      className="rounded-full bg-white px-3 py-1.5 text-sm font-medium text-brand-deep ring-1 ring-slate-200"
                    >
                      {lang === "bn"
                        ? item === "Office furniture"
                          ? "অফিস আসবাবপত্র"
                          : item === "Stationery"
                            ? "স্টেশনারি"
                            : item === "Computer equipment"
                              ? "কম্পিউটার সরঞ্জাম"
                              : "সাধারণ পণ্য"
                        : item}
                    </li>
                  ),
                )}
              </ul>
            </div>
            <aside className="rounded-2xl bg-brand-deep p-6 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-100">
                {t.landing.personaLabel}
              </p>
              <p className="mt-3 text-lg font-semibold">ABC Office Solutions Ltd.</p>
              <p className="mt-2 text-sm leading-6 text-white/80">{t.landing.persona}</p>
            </aside>
          </div>
        </section>

        <section id="features" className="scroll-mt-24 border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <h2 className="text-2xl font-semibold text-brand-deep sm:text-3xl">
              {t.landing.featureTitle}
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
              {t.landing.featureBody}
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {t.landing.features.map((feature, index) => (
                <article key={feature.title} className="rounded-2xl border border-slate-200 p-5">
                  <p className="text-xs font-semibold text-brand-teal">0{index + 1}</p>
                  <h3 className="mt-2 text-base font-semibold text-brand-deep">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{feature.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="how" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <h2 className="text-2xl font-semibold text-brand-deep sm:text-3xl">
              {t.landing.howTitle}
            </h2>
            <ol className="mt-8 grid gap-4 md:grid-cols-4">
              {t.landing.steps.map((step, index) => (
                <li key={step.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-teal text-sm font-semibold text-white">
                    {index + 1}
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-brand-deep">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl space-y-8 px-4 py-14 sm:px-6">
            <h2 className="text-2xl font-semibold text-brand-deep">{lang === "en" ? "A clearer preparation workflow" : "আরও পরিষ্কার প্রস্তুতির ধারা"}</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <article className="rounded-2xl border border-slate-200 bg-slate-50 p-5"><h3 className="font-semibold">{lang === "en" ? "Before: scattered preparation" : "আগে: ছড়ানো প্রস্তুতি"}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{lang === "en" ? "Read tender → search folders → compare documents by hand → discover gaps near the deadline." : "দরপত্র পড়া → ফোল্ডারে খোঁজা → হাতে নথি মেলানো → সময়সীমার কাছে ঘাটতি ধরা পড়া।"}</p></article>
              <article className="rounded-2xl border border-teal-200 bg-teal-50 p-5"><h3 className="font-semibold">{lang === "en" ? "With DolilPilot: proposed workflow" : "দলিলপাইলটে: প্রস্তাবিত ধারা"}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{lang === "en" ? "Reuse company records → match requirements to evidence → review flagged gaps → prepare a draft for human review." : "প্রতিষ্ঠানের রেকর্ড পুনর্ব্যবহার → শর্তের সাথে প্রমাণ মেলানো → চিহ্নিত ঘাটতি দেখা → মানুষের পর্যালোচনার জন্য খসড়া প্রস্তুত।"}</p></article>
            </div>
            <article className="rounded-2xl border border-slate-200 p-5"><h2 className="text-xl font-semibold text-brand-deep">{lang === "en" ? "Proposed technology · future work" : "প্রস্তাবিত প্রযুক্তি · ভবিষ্যৎ কাজ"}</h2><p className="mt-3 text-sm leading-7 text-slate-600">{lang === "en" ? "Bilingual OCR → structured document extraction → retrieval of regulatory sources → requirement-to-evidence matching → deterministic validation → supported form preparation. None of these AI or backend capabilities are implemented. This Round 1 prototype uses only predefined synthetic results." : "দ্বিভাষিক ওসিআর → নথির তথ্য কাঠামোবদ্ধ করা → নিয়ন্ত্রক সূত্র খোঁজা → শর্তের সাথে প্রমাণ মেলানো → নির্ধারিত নিয়মে যাচাই → ফরম প্রস্তুতিতে সহায়তা। এসব এআই বা ব্যাকএন্ড সুবিধা বাস্তবায়িত হয়নি। রাউন্ড ১-এর এই প্রোটোটাইপ শুধু আগে থেকে লেখা কাল্পনিক ফলাফল ব্যবহার করে।"}</p></article>
          </div>
        </section>

        <section id="pricing" className="scroll-mt-24 border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <h2 className="text-2xl font-semibold text-brand-deep sm:text-3xl">
              {t.landing.modelTitle}
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
              {t.landing.modelBody}
            </p>
            <p className="mt-2 text-sm font-medium text-amber-900">{t.proposed}</p>
            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              {pricingPlans.map((plan) => (
                <article
                  key={plan.id}
                  className={
                    plan.featured
                      ? "rounded-2xl border-2 border-brand-teal bg-white p-5 shadow-card"
                      : "rounded-2xl border border-slate-200 bg-brand-canvas p-5"
                  }
                >
                  <h3 className="text-lg font-semibold text-brand-deep">{tx(lang, plan.name)}</h3>
                  <p className="mt-3 text-3xl font-semibold tracking-tight text-brand-deep">
                    {tx(lang, plan.price)}
                  </p>
                  <p className="text-sm text-slate-500">{tx(lang, plan.cadence)}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{tx(lang, plan.audience)}</p>
                  <ul className="mt-4 space-y-2 text-sm text-slate-700">
                    {plan.points.map((point) => (
                      <li key={point.en}>{tx(lang, point)}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p className="mt-4 text-sm text-slate-500">{t.noPayment}</p>
          </div>
        </section>

        <section id="sdg" className="scroll-mt-24">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 sm:px-6 lg:grid-cols-[12rem_minmax(0,1fr)]">
            <div className="flex h-28 w-28 items-center justify-center rounded-2xl bg-brand-deep text-5xl font-semibold text-white">
              8
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-brand-deep sm:text-3xl">
                {t.landing.sdgTitle}
              </h2>
              <p className="mt-3 text-base leading-7 text-slate-600">{t.landing.sdgBody}</p>
              <ul className="mt-5 space-y-3">
                {sdgPoints.map((point) => (
                  <li key={point.en} className="text-sm leading-6 text-slate-700">
                    {tx(lang, point)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-brand-deep">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-white">{t.landing.ctaTitle}</h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-white/80">{t.landing.ctaBody}</p>
            </div>
            <Button to="/app" variant="secondary">
              {t.actions.launch}
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <p className="mx-auto max-w-6xl px-4 py-6 text-xs leading-5 text-slate-500 sm:px-6">
          {t.landing.footer}
        </p>
      </footer>
    </div>
  );
}
