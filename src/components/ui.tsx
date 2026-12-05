import { useEffect, useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Info, type LucideIcon } from "lucide-react";
import { useI18n } from "../i18n/LanguageContext";
import { cx } from "../lib/text";
import type { FindingStatus } from "../data/demo";
import {
  AlertTriangle,
  CheckCircle2,
  CircleHelp,
  FileWarning,
  XCircle,
} from "lucide-react";

const buttonStyles = {
  primary: "bg-brand-teal text-white hover:bg-[#0F766E]",
  secondary:
    "border border-slate-300 bg-white text-brand-deep hover:bg-slate-50",
  dark: "bg-brand-deep text-white hover:bg-[#0C2F2A]",
  ghost: "text-brand-deep hover:bg-emerald-50",
} as const;

export function Button({
  children,
  to,
  variant = "primary",
  className,
  type = "button",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  to?: string;
  variant?: keyof typeof buttonStyles;
}) {
  const classes = cx(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50",
    buttonStyles[variant],
    className,
  );
  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}

export function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cx(
        "rounded-2xl border border-slate-200 bg-white p-5 shadow-card",
        className,
      )}
    >
      {children}
    </section>
  );
}

export function PageHeader({
  eyebrow,
  title,
  lede,
  actions,
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
  actions?: ReactNode;
}) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-3xl">
        {eyebrow ? (
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-teal">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-brand-deep sm:text-3xl">
          {title}
        </h1>
        {lede ? <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">{lede}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
    </header>
  );
}

export function PrototypeNotice() {
  const { t } = useI18n();
  return (
    <div className="no-print border-b border-amber-200 bg-amber-50 px-4 py-3 text-amber-950 sm:px-6">
      <p className="mx-auto flex max-w-6xl gap-2 text-xs leading-5 sm:text-sm">
        <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{t.notice}</span>
      </p>
    </div>
  );
}

export function EmptyState({
  icon: Icon,
  title,
  body,
  action,
}: {
  icon: LucideIcon;
  title: string;
  body: string;
  action?: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
      <Icon className="mx-auto h-8 w-8 text-slate-400" aria-hidden="true" />
      <h2 className="mt-4 text-lg font-semibold text-brand-deep">{title}</h2>
      <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-600">{body}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

const statusStyles: Record<FindingStatus, { icon: LucideIcon; className: string }> = {
  matched: {
    icon: CheckCircle2,
    className: "bg-emerald-50 text-emerald-900 ring-emerald-200",
  },
  missing: {
    icon: XCircle,
    className: "bg-rose-50 text-rose-900 ring-rose-200",
  },
  inconsistent: {
    icon: AlertTriangle,
    className: "bg-amber-50 text-amber-950 ring-amber-200",
  },
  mismatch: {
    icon: FileWarning,
    className: "bg-orange-50 text-orange-950 ring-orange-200",
  },
  review: {
    icon: CircleHelp,
    className: "bg-sky-50 text-sky-950 ring-sky-200",
  },
};

export function StatusBadge({ status }: { status: FindingStatus }) {
  const { t } = useI18n();
  const meta = statusStyles[status];
  const Icon = meta.icon;
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset",
        meta.className,
      )}
    >
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {t.status[status]}
    </span>
  );
}

export function Modal({
  title,
  children,
  onClose,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
}) {
  const { t } = useI18n();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const trigger = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "Tab") {
        event.preventDefault();
        closeRef.current?.focus();
      }
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      trigger?.focus();
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
      <div className="absolute inset-0 bg-slate-900/50" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        className="relative z-10 max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-t-2xl bg-white shadow-card sm:rounded-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4">
          <h2 id="dialog-title" className="text-lg font-semibold text-brand-deep">
            {title}
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="min-h-11 rounded-lg px-3 text-sm font-semibold text-slate-600 hover:bg-slate-100"
          >
            {t.close}
          </button>
        </div>
        <div className="px-5 py-4">{children}</div>
      </div>
    </div>
  );
}

export function SampleScore({ large = false }: { large?: boolean }) {
  const { t } = useI18n();
  return (
    <div>
      <p
        className={cx(
          "font-semibold tracking-tight text-brand-deep",
          large ? "text-5xl" : "text-3xl",
        )}
      >
        50%
      </p>
      <p className="mt-1 text-sm font-medium text-slate-800">{t.scoreFraction}</p>
      <p className="mt-1 text-xs leading-5 text-slate-500">{t.scoreCaption}</p>
    </div>
  );
}
