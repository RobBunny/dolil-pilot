import { useI18n } from "../i18n/LanguageContext";
import { cx } from "../lib/text";

export function Logo({
  tone = "dark",
  compact = false,
}: {
  tone?: "dark" | "light";
  compact?: boolean;
}) {
  const { lang, t } = useI18n();
  const companion = lang === "bn" ? "DolilPilot" : t.brandBn;

  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        viewBox="0 0 32 32"
        className="h-9 w-9 shrink-0"
        aria-hidden="true"
      >
        <rect
          x="5"
          y="3.5"
          width="15"
          height="20"
          rx="2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          className={tone === "light" ? "text-white" : "text-brand-deep"}
        />
        <path
          d="M9 9.5h7M9 13h7"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          className={tone === "light" ? "text-white" : "text-brand-deep"}
        />
        <circle cx="22" cy="22" r="7" fill="#0D9488" />
        <path
          d="M18.7 22.1l2.1 2.1 4.2-4.5"
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className={cx("leading-tight", compact && "sr-only sm:not-sr-only")}>
        <span
          className={cx(
            "block text-sm font-semibold tracking-tight",
            tone === "light" ? "text-white" : "text-brand-deep",
          )}
        >
          {t.brand}
        </span>
        <span
          className={cx(
            "block text-[11px] font-medium tracking-wide",
            tone === "light" ? "text-teal-100" : "text-brand-teal",
          )}
        >
          {companion}
        </span>
      </span>
    </span>
  );
}
