import { useI18n } from "../i18n/LanguageContext";
import { cx } from "../lib/text";

export function LanguageToggle({ tone = "light" }: { tone?: "light" | "dark" }) {
  const { lang, setLang, t } = useI18n();
  const shell =
    tone === "dark"
      ? "border-white/15 bg-white/5"
      : "border-slate-200 bg-white";

  return (
    <div
      role="group"
      aria-label={t.languageLabel}
      className={cx("inline-flex rounded-lg border p-0.5", shell)}
    >
      {(
        [
          ["en", "EN"],
          ["bn", "বাং"],
        ] as const
      ).map(([code, label]) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            onClick={() => setLang(code)}
            className={cx(
              "min-h-9 rounded-md px-2.5 text-sm font-semibold",
              active
                ? "bg-brand-teal text-white"
                : tone === "dark"
                  ? "text-white/80 hover:text-white"
                  : "text-slate-600 hover:text-brand-deep",
            )}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
