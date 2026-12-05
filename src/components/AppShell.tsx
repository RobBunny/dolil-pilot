import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import {
  Building2,
  CircleDollarSign,
  ClipboardCheck,
  FileSearch,
  FileText,
  FolderOpen,
  LayoutDashboard,
  Menu,
  X,
  type LucideIcon,
} from "lucide-react";
import { useI18n } from "../i18n/LanguageContext";
import { cx } from "../lib/text";
import { LanguageToggle } from "./LanguageToggle";
import { Logo } from "./Logo";
import { PrototypeNotice } from "./ui";

const links: Array<{
  to: string;
  end?: boolean;
  icon: LucideIcon;
  key:
    | "dashboard"
    | "company"
    | "vault"
    | "analysis"
    | "report"
    | "form"
    | "history"
    | "pricing";
}> = [
  { to: "/app", end: true, icon: LayoutDashboard, key: "dashboard" },
  { to: "/app/company", icon: Building2, key: "company" },
  { to: "/app/vault", icon: FolderOpen, key: "vault" },
  { to: "/app/analysis", icon: FileSearch, key: "analysis" },
  { to: "/app/report", icon: ClipboardCheck, key: "report" },
  { to: "/app/form", icon: FileText, key: "form" },
  { to: "/app/history", icon: ClipboardCheck, key: "history" },
  { to: "/app/pricing", icon: CircleDollarSign, key: "pricing" },
];

export function AppShell() {
  const { t } = useI18n();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const nav = (
    <nav aria-label={t.nav.primary} className="flex flex-1 flex-col gap-1">
      {links.map((link) => {
        const Icon = link.icon;
        return (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              cx(
                "flex items-center gap-3 rounded-lg border-l-2 px-3 py-2.5 text-sm font-medium leading-snug",
                isActive
                  ? "border-brand-teal bg-white/10 text-white"
                  : "border-transparent text-white/75 hover:bg-white/5 hover:text-white",
              )
            }
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.nav[link.key]}</span>
          </NavLink>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-brand-canvas">
      <aside className="no-print fixed inset-y-0 left-0 z-40 hidden w-72 flex-col bg-brand-deep px-4 py-5 md:flex">
        <div className="px-2">
          <Logo tone="light" />
        </div>
        <div className="mt-8">{nav}</div>
        <div className="mt-6 space-y-3 px-2">
          <LanguageToggle tone="dark" />
          <p className="text-xs leading-5 text-white/60">
            {t.competition} · Round 1
          </p>
        </div>
      </aside>

      <div className="md:pl-72">
        <header className="no-print sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 md:hidden">
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg text-brand-deep"
            aria-label={open ? t.nav.closeMenu : t.nav.menu}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <Logo />
          <LanguageToggle />
        </header>

        {open ? (
          <div className="no-print fixed inset-0 z-40 md:hidden">
            <button
              type="button"
              className="absolute inset-0 bg-slate-900/50"
              aria-label={t.nav.closeMenu}
              onClick={() => setOpen(false)}
            />
            <div className="relative flex h-full w-72 flex-col bg-brand-deep px-4 py-5">
              <Logo tone="light" />
              <div className="mt-8">{nav}</div>
            </div>
          </div>
        ) : null}

        <PrototypeNotice />
        <main id="main" tabIndex={-1} className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
