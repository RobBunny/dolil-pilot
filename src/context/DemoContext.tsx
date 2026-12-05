import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  documents,
  FURNITURE_TENDER_ID,
  initialCompany,
  type CompanyProfile,
} from "../data/demo";

interface DemoValue {
  company: CompanyProfile;
  updateCompany: (patch: Partial<CompanyProfile>) => void;
  resetCompany: () => void;
  tenderId: string | null;
  setTenderId: (id: string) => void;
  documentIds: string[];
  toggleDocument: (id: string) => void;
  selectAllOnFile: () => void;
  clearDocuments: () => void;
  verified: boolean;
  verifiedTenderId: string | null;
  verifiedDocumentIds: string[];
  markVerified: () => void;
  loadSampleReport: () => void;
  resetDemo: () => void;
}

const DemoContext = createContext<DemoValue | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [company, setCompany] = useState<CompanyProfile>(initialCompany);
  const [tenderId, setTenderId] = useState<string | null>(null);
  const [documentIds, setDocumentIds] = useState<string[]>([]);
  const [verified, setVerified] = useState(false);
  const [verifiedTenderId, setVerifiedTenderId] = useState<string | null>(null);
  const [verifiedDocumentIds, setVerifiedDocumentIds] = useState<string[]>([]);

  const value = useMemo<DemoValue>(
    () => ({
      company,
      updateCompany: (patch) => setCompany((current) => ({ ...current, ...patch })),
      resetCompany: () => setCompany(initialCompany),
      tenderId,
      setTenderId,
      documentIds,
      toggleDocument: (id) => {
        const document = documents.find((item) => item.id === id);
        if (!document?.onFile) return;
        setDocumentIds((current) =>
          current.includes(id)
            ? current.filter((item) => item !== id)
            : [...current, id],
        );
      },
      selectAllOnFile: () =>
        setDocumentIds(documents.filter((item) => item.onFile).map((item) => item.id)),
      clearDocuments: () => setDocumentIds([]),
      verified,
      verifiedTenderId,
      verifiedDocumentIds,
      markVerified: () => {
        setVerified(true);
        setVerifiedTenderId(tenderId);
        setVerifiedDocumentIds(documentIds);
      },
      loadSampleReport: () => {
        const onFile = documents.filter((item) => item.onFile).map((item) => item.id);
        setTenderId(FURNITURE_TENDER_ID);
        setDocumentIds(onFile);
        setVerified(true);
        setVerifiedTenderId(FURNITURE_TENDER_ID);
        setVerifiedDocumentIds(onFile);
      },
      resetDemo: () => {
        setCompany(initialCompany);
        setTenderId(null);
        setDocumentIds([]);
        setVerified(false);
        setVerifiedTenderId(null);
        setVerifiedDocumentIds([]);
      },
    }),
    [company, tenderId, documentIds, verified, verifiedTenderId, verifiedDocumentIds],
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo(): DemoValue {
  const value = useContext(DemoContext);
  if (!value) {
    throw new Error("useDemo must be used within DemoProvider");
  }
  return value;
}
