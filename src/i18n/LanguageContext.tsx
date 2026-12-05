import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { bn, en, type Dictionary } from "./strings";
import type { Lang } from "../lib/text";

const STORAGE_KEY = "dolilpilot-lang";

interface LanguageValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dictionary;
}

const LanguageContext = createContext<LanguageValue | null>(null);

function readInitialLang(): Lang {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === "bn" ? "bn" : "en";
  } catch {
    return "en";
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang === "bn" ? "bn" : "en";
    document.documentElement.style.fontFamily =
      lang === "bn"
        ? '"Noto Sans Bengali", Inter, system-ui, sans-serif'
        : 'Inter, "Noto Sans Bengali", system-ui, sans-serif';
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* Preference stays in memory if storage is blocked. */
    }
  }, [lang]);

  const value = useMemo<LanguageValue>(
    () => ({
      lang,
      setLang: setLangState,
      t: lang === "bn" ? bn : en,
    }),
    [lang],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useI18n(): LanguageValue {
  const value = useContext(LanguageContext);
  if (!value) {
    throw new Error("useI18n must be used within LanguageProvider");
  }
  return value;
}
