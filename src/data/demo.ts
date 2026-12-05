import type { Copy } from "../lib/text";

export const FURNITURE_TENDER_ID = "tender-furniture";
export const COMPUTER_TENDER_ID = "tender-computers";

export interface CompanyProfile {
  legalName: string;
  address: string;
  phone: string;
  email: string;
  proprietor: string;
}

export const initialCompany: CompanyProfile = {
  legalName: "ABC Office Solutions Ltd.",
  address: "House 42, Road 11, Dhanmondi, Dhaka 1205",
  phone: "+880 1711-445566",
  email: "tenders@abc-office.example",
  proprietor: "Rahim Ahmed",
};

export const companyFacts = {
  tradeName: "ABC Office Solutions",
  district: "Dhaka",
  established: "12 March 2016",
  employees: "18",
  tin: "123456789012",
  bin: "001234567-0101",
  tradeLicence: "TRAD/DHK/2024/004821",
  sectors: {
    en: "Office furniture, stationery, computer equipment and general goods",
    bn: "অফিস আসবাবপত্র, স্টেশনারি, কম্পিউটার সরঞ্জাম ও সাধারণ পণ্য",
  } satisfies Copy,
  summary: {
    en: "A fictional Dhaka SME used only for this demonstration. It supplies everyday goods to public institutions and keeps eligibility papers in one sample vault.",
    bn: "এই প্রদর্শনের জন্য তৈরি একটি কাল্পনিক ঢাকার এসএমই। প্রতিষ্ঠানটি সরকারি অফিসে নিত্যপণ্য সরবরাহ করে এবং যোগ্যতার নথি একটি নমুনা ভল্টে রাখে।",
  } satisfies Copy,
};

export interface PreviewLine {
  en: string;
  bn: string;
  mark?: string;
}

export interface SampleDocument {
  id: string;
  onFile: boolean;
  pages: string;
  name: Copy;
  kind: Copy;
  issuer: Copy;
  updated: string;
  summary: Copy;
  preview: PreviewLine[];
}

export const documents: SampleDocument[] = [
  {
    id: "doc-trade",
    onFile: true,
    pages: "1",
    name: { en: "Trade licence", bn: "ট্রেড লাইসেন্স" },
    kind: { en: "Eligibility", bn: "যোগ্যতা" },
    issuer: {
      en: "Sample City Corporation (fictional layout)",
      bn: "নমুনা সিটি করপোরেশন (কাল্পনিক বিন্যাস)",
    },
    updated: "01 Jul 2026",
    summary: {
      en: "Shows the legal name, Dhanmondi address, business nature and a validity window through 30 June 2027.",
      bn: "আইনি নাম, ধানমন্ডির ঠিকানা, ব্যবসার ধরন এবং ৩০ জুন ২০২৭ পর্যন্ত মেয়াদ দেখায়।",
    },
    preview: [
      {
        en: "SAMPLE — NOT A REAL DOCUMENT",
        bn: "নমুনা — এটি প্রকৃত নথি নয়",
      },
      {
        en: "Trade licence no. TRAD/DHK/2024/004821",
        bn: "ট্রেড লাইসেন্স নং TRAD/DHK/2024/004821",
        mark: "licence",
      },
      {
        en: "Business name: ABC Office Solutions Ltd.",
        bn: "প্রতিষ্ঠানের নাম: ABC Office Solutions Ltd.",
        mark: "name",
      },
      {
        en: "Address: House 42, Road 11, Dhanmondi, Dhaka 1205",
        bn: "ঠিকানা: বাড়ি ৪২, রোড ১১, ধানমন্ডি, ঢাকা ১২০৫",
        mark: "address",
      },
      {
        en: "Nature of business: office furniture, stationery and computer equipment",
        bn: "ব্যবসার ধরন: অফিস আসবাবপত্র, স্টেশনারি ও কম্পিউটার সরঞ্জাম",
      },
      {
        en: "Proprietor named on the sample: Rahim Ahmed",
        bn: "নমুনায় উল্লিখিত স্বত্বাধিকারী: রাহিম আহমেদ",
        mark: "signatory",
      },
      {
        en: "Validity shown: 01 July 2026 – 30 June 2027",
        bn: "দেখানো মেয়াদ: ০১ জুলাই ২০২৬ – ৩০ জুন ২০২৭",
        mark: "validity",
      },
      { en: "Sample page 1 of 1", bn: "নমুনা পৃষ্ঠা ১ / ১" },
    ],
  },
  {
    id: "doc-tin",
    onFile: true,
    pages: "1",
    name: { en: "e-TIN certificate", bn: "ই-টিন সনদ" },
    kind: { en: "Tax", bn: "কর" },
    issuer: {
      en: "Sample e-TIN layout (not an official certificate)",
      bn: "নমুনা ই-টিন বিন্যাস (সরকারি সনদ নয়)",
    },
    updated: "04 Aug 2024",
    summary: {
      en: "Names ABC Office Solutions Ltd. and repeats the Dhanmondi address used on the trade licence.",
      bn: "ABC Office Solutions Ltd.-এর নাম এবং ট্রেড লাইসেন্সের ধানমন্ডির ঠিকানাই এখানে আছে।",
    },
    preview: [
      { en: "SAMPLE — NOT A REAL DOCUMENT", bn: "নমুনা — এটি প্রকৃত নথি নয়" },
      { en: "e-TIN: 123456789012", bn: "ই-টিন: 123456789012", mark: "tin" },
      {
        en: "Name: ABC Office Solutions Ltd.",
        bn: "নাম: ABC Office Solutions Ltd.",
        mark: "name",
      },
      {
        en: "Address: House 42, Road 11, Dhanmondi, Dhaka 1205",
        bn: "ঠিকানা: বাড়ি ৪২, রোড ১১, ধানমন্ডি, ঢাকা ১২০৫",
        mark: "address",
      },
      {
        en: "Status printed on the sample: Active",
        bn: "নমুনায় মুদ্রিত অবস্থা: সক্রিয়",
      },
      { en: "Sample page 1 of 1", bn: "নমুনা পৃষ্ঠা ১ / ১" },
    ],
  },
  {
    id: "doc-bin",
    onFile: true,
    pages: "1",
    name: { en: "BIN certificate", bn: "বিআইএন সনদ" },
    kind: { en: "VAT", bn: "ভ্যাট" },
    issuer: {
      en: "Sample BIN layout (not an official certificate)",
      bn: "নমুনা বিআইএন বিন্যাস (সরকারি সনদ নয়)",
    },
    updated: "19 Jan 2025",
    summary: {
      en: "Shows BIN 001234567-0101 for the same legal name and Dhanmondi address.",
      bn: "একই আইনি নাম ও ধানমন্ডির ঠিকানায় বিআইএন 001234567-0101 দেখায়।",
    },
    preview: [
      { en: "SAMPLE — NOT A REAL DOCUMENT", bn: "নমুনা — এটি প্রকৃত নথি নয়" },
      { en: "BIN: 001234567-0101", bn: "বিআইএন: 001234567-0101", mark: "bin" },
      {
        en: "Registered name: ABC Office Solutions Ltd.",
        bn: "নিবন্ধিত নাম: ABC Office Solutions Ltd.",
        mark: "name",
      },
      {
        en: "Address: House 42, Road 11, Dhanmondi, Dhaka 1205",
        bn: "ঠিকানা: বাড়ি ৪২, রোড ১১, ধানমন্ডি, ঢাকা ১২০৫",
        mark: "address",
      },
      { en: "Sample page 1 of 1", bn: "নমুনা পৃষ্ঠা ১ / ১" },
    ],
  },
  {
    id: "doc-experience",
    onFile: true,
    pages: "1–2",
    name: { en: "Experience certificate", bn: "অভিজ্ঞতার সনদ" },
    kind: { en: "Experience", bn: "অভিজ্ঞতা" },
    issuer: {
      en: "Sample District Office (fictional issuer)",
      bn: "নমুনা জেলা অফিস (কাল্পনিক ইস্যুকারী)",
    },
    updated: "02 Sep 2023",
    summary: {
      en: "Certifies a 2023 stationery supply worth BDT 6,40,000 and prints a Green Road address.",
      bn: "২০২৩ সালের ৬,৪০,০০০ টাকার স্টেশনারি সরবরাহ উল্লেখ করে এবং গ্রিন রোডের ঠিকানা দেয়।",
    },
    preview: [
      { en: "SAMPLE — NOT A REAL DOCUMENT", bn: "নমুনা — এটি প্রকৃত নথি নয়" },
      {
        en: "Page 1. ABC Office Solutions Ltd. of 18/B, Green Road, Dhaka 1205 supplied stationery to Sample District Office.",
        bn: "পৃষ্ঠা ১। ১৮/বি, গ্রিন রোড, ঢাকা ১২০৫-এর ABC Office Solutions Ltd. নমুনা জেলা অফিসে স্টেশনারি সরবরাহ করেছে।",
        mark: "address",
      },
      {
        en: "Contract SAMPLE/2023/STN/19. Value: BDT 6,40,000. Period: March 2023 – August 2023.",
        bn: "চুক্তি SAMPLE/2023/STN/19। মূল্য: ৬,৪০,০০০ টাকা। সময়: মার্চ ২০২৩ – আগস্ট ২০২৩।",
        mark: "value",
      },
      {
        en: "Goods stated on the sample: stationery. Office furniture is not mentioned.",
        bn: "নমুনায় উল্লিখিত পণ্য: স্টেশনারি। অফিস আসবাবপত্রের উল্লেখ নেই।",
        mark: "goods",
      },
      {
        en: "Page 2. Signature block for an authorised officer of Sample District Office. No second contract is attached.",
        bn: "পৃষ্ঠা ২। নমুনা জেলা অফিসের একজন ক্ষমতাপ্রাপ্ত কর্মকর্তার স্বাক্ষরস্থল। দ্বিতীয় কোনো চুক্তি সংযুক্ত নেই।",
      },
    ],
  },
  {
    id: "doc-solvency",
    onFile: false,
    pages: "—",
    name: { en: "Bank solvency certificate", bn: "ব্যাংক সলভেন্সি সনদ" },
    kind: { en: "Financial", bn: "আর্থিক" },
    issuer: {
      en: "Not in the sample vault",
      bn: "নমুনা ভল্টে নেই",
    },
    updated: "—",
    summary: {
      en: "This slot is empty on purpose. The sample report uses it to show missing evidence.",
      bn: "এই ঘরটি ইচ্ছাকৃতভাবে খালি। নমুনা প্রতিবেদন এখানে অনুপস্থিত প্রমাণ দেখায়।",
    },
    preview: [],
  },
];

export interface TenderRequirement {
  id: string;
  text: Copy;
}

export interface SampleTender {
  id: string;
  hasReport: boolean;
  reference: string;
  published: string;
  deadline: string;
  value: Copy;
  title: Copy;
  buyer: Copy;
  location: Copy;
  summary: Copy;
  requirements: TenderRequirement[];
}

export const tenders: SampleTender[] = [
  {
    id: FURNITURE_TENDER_ID,
    hasReport: true,
    reference: "DEMO-EGP-2026-OF-0142",
    published: "20 Nov 2026",
    deadline: "20 Jan 2027",
    value: { en: "BDT 48,50,000", bn: "৪৮,৫০,০০০ টাকা" },
    title: {
      en: "Supply of office furniture and workstation equipment",
      bn: "অফিস আসবাবপত্র ও ওয়ার্কস্টেশন সরঞ্জাম সরবরাহ",
    },
    buyer: {
      en: "Sample Directorate of Administration (fictional procuring entity)",
      bn: "নমুনা প্রশাসন অধিদপ্তর (কাল্পনিক ক্রয়কারী সত্তা)",
    },
    location: { en: "Dhaka", bn: "ঢাকা" },
    summary: {
      en: "A synthetic tender for desks, chairs and workstation equipment. This is the only tender with a predefined verification report in the prototype.",
      bn: "ডেস্ক, চেয়ার ও ওয়ার্কস্টেশন সরঞ্জামের একটি কাল্পনিক দরপত্র। এই প্রোটোটাইপে আগে থেকে লেখা যাচাই প্রতিবেদন শুধু এই দরপত্রের।",
    },
    requirements: [
      {
        id: "req-trade",
        text: {
          en: "Valid trade licence of the bidding entity.",
          bn: "দরদাতা প্রতিষ্ঠানের বৈধ ট্রেড লাইসেন্স।",
        },
      },
      {
        id: "req-tin",
        text: {
          en: "e-TIN certificate in the name of the bidder.",
          bn: "দরদাতার নামে ই-টিন সনদ।",
        },
      },
      {
        id: "req-bin",
        text: {
          en: "BIN certificate for VAT registration.",
          bn: "ভ্যাট নিবন্ধনের বিআইএন সনদ।",
        },
      },
      {
        id: "req-name",
        text: {
          en: "Legal name must agree across the trade licence and e-TIN.",
          bn: "ট্রেড লাইসেন্স ও ই-টিনে আইনি নাম একই হতে হবে।",
        },
      },
      {
        id: "req-solvency",
        text: {
          en: "Bank solvency certificate issued within the last 6 months.",
          bn: "গত ৬ মাসের মধ্যে ইস্যু করা ব্যাংক সলভেন্সি সনদ।",
        },
      },
      {
        id: "req-experience",
        text: {
          en: "At least one public-sector office furniture contract in the last 5 years, valued at BDT 15,00,000 or more.",
          bn: "গত ৫ বছরে সরকারি খাতে অফিস আসবাবপত্রের অন্তত একটি চুক্তি, যার মূল্য ১৫,০০,০০০ টাকা বা তার বেশি।",
        },
      },
      {
        id: "req-address",
        text: {
          en: "Business address must be consistent across eligibility documents.",
          bn: "যোগ্যতার নথিগুলোতে ব্যবসার ঠিকানা সামঞ্জস্যপূর্ণ হতে হবে।",
        },
      },
      {
        id: "req-signatory",
        text: {
          en: "Name of the person authorised to sign the application.",
          bn: "আবেদনে স্বাক্ষরের জন্য ক্ষমতাপ্রাপ্ত ব্যক্তির নাম।",
        },
      },
    ],
  },
  {
    id: COMPUTER_TENDER_ID,
    hasReport: false,
    reference: "DEMO-EGP-2026-IT-0088",
    published: "02 Dec 2026",
    deadline: "04 Feb 2027",
    value: { en: "BDT 27,90,000", bn: "২৭,৯০,০০০ টাকা" },
    title: {
      en: "Supply of desktop computers and UPS units",
      bn: "ডেস্কটপ কম্পিউটার ও ইউপিএস সরবরাহ",
    },
    buyer: {
      en: "Sample Education Board Procurement Cell (fictional procuring entity)",
      bn: "নমুনা শিক্ষা বোর্ড ক্রয় সেল (কাল্পনিক ক্রয়কারী সত্তা)",
    },
    location: { en: "Dhaka", bn: "ঢাকা" },
    summary: {
      en: "An unavailable future demonstration scenario. Simulated verification is unavailable for it in this prototype. Requirements can still be read.",
      bn: "ভবিষ্যতের জন্য রাখা একটি অনুপলব্ধ নমুনা দরপত্র। এই প্রোটোটাইপে এর নমুনা যাচাই নেই। শর্তগুলো পড়া যায়।",
    },
    requirements: [
      {
        id: "req-it-1",
        text: {
          en: "Valid trade licence covering computer equipment.",
          bn: "কম্পিউটার সরঞ্জাম অন্তর্ভুক্ত এমন বৈধ ট্রেড লাইসেন্স।",
        },
      },
      {
        id: "req-it-2",
        text: {
          en: "Manufacturer authorisation for the proposed desktop brand.",
          bn: "প্রস্তাবিত ডেস্কটপ ব্র্যান্ডের প্রস্তুতকারক অনুমোদন।",
        },
      },
      {
        id: "req-it-3",
        text: {
          en: "Delivery in Dhaka within 21 days of award.",
          bn: "কার্যাদেশের ২১ দিনের মধ্যে ঢাকায় সরবরাহ।",
        },
      },
    ],
  },
];

export type FindingStatus =
  | "matched"
  | "missing"
  | "inconsistent"
  | "mismatch"
  | "review";

export interface EvidenceRef {
  documentId: string;
  pages: string;
  documentName: Copy;
  excerpt: Copy;
  marks?: string[];
}

export interface ComparedValue {
  label: Copy;
  value: Copy;
}

export interface Finding {
  id: string;
  status: FindingStatus;
  title: Copy;
  summary: Copy;
  requirement: Copy;
  action: Copy;
  evidence: EvidenceRef[];
  comparison?: ComparedValue[];
  emptyNote?: Copy;
}

export const findings: Finding[] = [
  {
    id: "trade",
    status: "matched",
    title: { en: "Trade licence", bn: "ট্রেড লাইসেন্স" },
    summary: {
      en: "The sample licence is on file, names the bidder and is dated through 30 June 2027.",
      bn: "নমুনা লাইসেন্স ভল্টে আছে, দরদাতার নাম আছে এবং মেয়াদ ৩০ জুন ২০২৭ পর্যন্ত।",
    },
    requirement: {
      en: "Valid trade licence of the bidding entity.",
      bn: "দরদাতা প্রতিষ্ঠানের বৈধ ট্রেড লাইসেন্স।",
    },
    action: {
      en: "No sample correction is indicated. Before a real submission, a person should still confirm that the original licence is current.",
      bn: "নমুনায় কোনো সংশোধনের ইঙ্গিত নেই। প্রকৃত জমা দেওয়ার আগে একজন মানুষকে নিশ্চিত করতে হবে যে মূল লাইসেন্স এখনো মেয়াদযুক্ত।",
    },
    evidence: [
      {
        documentId: "doc-trade",
        pages: "1",
        documentName: { en: "Trade licence", bn: "ট্রেড লাইসেন্স" },
        excerpt: {
          en: "Licence TRAD/DHK/2024/004821. ABC Office Solutions Ltd. Validity 01 July 2026 – 30 June 2027.",
          bn: "লাইসেন্স TRAD/DHK/2024/004821। ABC Office Solutions Ltd.। মেয়াদ ০১ জুলাই ২০২৬ – ৩০ জুন ২০২৭।",
        },
        marks: ["licence", "name", "validity"],
      },
    ],
  },
  {
    id: "tin",
    status: "matched",
    title: { en: "e-TIN certificate", bn: "ই-টিন সনদ" },
    summary: {
      en: "The sample e-TIN is in the bidder's name and is marked active on the page.",
      bn: "নমুনা ই-টিন দরদাতার নামে এবং পৃষ্ঠায় সক্রিয় হিসেবে দেখানো।",
    },
    requirement: {
      en: "e-TIN certificate in the name of the bidder.",
      bn: "দরদাতার নামে ই-টিন সনদ।",
    },
    action: {
      en: "No sample correction is indicated. A person should compare the certificate with the original before using it.",
      bn: "নমুনায় কোনো সংশোধনের ইঙ্গিত নেই। ব্যবহারের আগে একজন মানুষকে সনদটি মূল কপির সাথে মেলাতে হবে।",
    },
    evidence: [
      {
        documentId: "doc-tin",
        pages: "1",
        documentName: { en: "e-TIN certificate", bn: "ই-টিন সনদ" },
        excerpt: {
          en: "TIN 123456789012. Name: ABC Office Solutions Ltd. Sample status: Active.",
          bn: "টিন 123456789012। নাম: ABC Office Solutions Ltd.। নমুনার অবস্থা: সক্রিয়।",
        },
        marks: ["tin", "name"],
      },
    ],
  },
  {
    id: "bin",
    status: "matched",
    title: { en: "BIN certificate", bn: "বিআইএন সনদ" },
    summary: {
      en: "The sample BIN certificate is on file for ABC Office Solutions Ltd.",
      bn: "ABC Office Solutions Ltd.-এর নমুনা বিআইএন সনদ ভল্টে আছে।",
    },
    requirement: {
      en: "BIN certificate for VAT registration.",
      bn: "ভ্যাট নিবন্ধনের বিআইএন সনদ।",
    },
    action: {
      en: "No sample correction is indicated. Confirm the BIN is still the one the company uses for billing.",
      bn: "নমুনায় কোনো সংশোধনের ইঙ্গিত নেই। বিআইএনটি প্রতিষ্ঠান এখনো বিলিংয়ে ব্যবহার করে কি না, তা যাচাই করুন।",
    },
    evidence: [
      {
        documentId: "doc-bin",
        pages: "1",
        documentName: { en: "BIN certificate", bn: "বিআইএন সনদ" },
        excerpt: {
          en: "BIN 001234567-0101. Registered name: ABC Office Solutions Ltd.",
          bn: "বিআইএন 001234567-0101। নিবন্ধিত নাম: ABC Office Solutions Ltd.।",
        },
        marks: ["bin", "name"],
      },
    ],
  },
  {
    id: "name",
    status: "matched",
    title: { en: "Legal name", bn: "আইনি নাম" },
    summary: {
      en: "The trade licence and e-TIN both print ABC Office Solutions Ltd.",
      bn: "ট্রেড লাইসেন্স ও ই-টিন দুটোতেই ABC Office Solutions Ltd. ছাপা।",
    },
    requirement: {
      en: "Legal name must agree across the trade licence and e-TIN.",
      bn: "ট্রেড লাইসেন্স ও ই-টিনে আইনি নাম একই হতে হবে।",
    },
    action: {
      en: "No sample correction is indicated for the legal name.",
      bn: "আইনি নাম নিয়ে নমুনায় কোনো সংশোধনের ইঙ্গিত নেই।",
    },
    evidence: [
      {
        documentId: "doc-trade",
        pages: "1",
        documentName: { en: "Trade licence", bn: "ট্রেড লাইসেন্স" },
        excerpt: {
          en: "Business name: ABC Office Solutions Ltd.",
          bn: "প্রতিষ্ঠানের নাম: ABC Office Solutions Ltd.",
        },
        marks: ["name"],
      },
      {
        documentId: "doc-tin",
        pages: "1",
        documentName: { en: "e-TIN certificate", bn: "ই-টিন সনদ" },
        excerpt: {
          en: "Name: ABC Office Solutions Ltd.",
          bn: "নাম: ABC Office Solutions Ltd.",
        },
        marks: ["name"],
      },
    ],
  },
  {
    id: "solvency",
    status: "missing",
    title: { en: "Bank solvency certificate", bn: "ব্যাংক সলভেন্সি সনদ" },
    summary: {
      en: "The sample vault has no bank solvency certificate, so this requirement has no evidence.",
      bn: "নমুনা ভল্টে কোনো ব্যাংক সলভেন্সি সনদ নেই, তাই এই শর্তের কোনো প্রমাণ নেই।",
    },
    requirement: {
      en: "Bank solvency certificate issued within the last 6 months.",
      bn: "গত ৬ মাসের মধ্যে ইস্যু করা ব্যাংক সলভেন্সি সনদ।",
    },
    action: {
      en: "Ask the company's bank for a solvency certificate if a real tender requires one. Add only a document the company actually holds. This prototype cannot request or create one.",
      bn: "প্রকৃত দরপত্রে প্রয়োজন হলে প্রতিষ্ঠানের ব্যাংক থেকে সলভেন্সি সনদ নিন। শুধু সেই নথি যোগ করুন যা প্রতিষ্ঠানের কাছে সত্যিই আছে। এই প্রোটোটাইপ সনদ চাইতে বা বানাতে পারে না।",
    },
    evidence: [],
    emptyNote: {
      en: "No sample page is available. The bank solvency slot was left empty so this finding can show missing evidence.",
      bn: "কোনো নমুনা পৃষ্ঠা নেই। অনুপস্থিত প্রমাণ দেখানোর জন্য ব্যাংক সলভেন্সির ঘর খালি রাখা হয়েছে।",
    },
  },
  {
    id: "experience",
    status: "mismatch",
    title: { en: "Supply experience", bn: "সরবরাহের অভিজ্ঞতা" },
    summary: {
      en: "The certificate is recent enough to fall inside five years, but it is for stationery worth BDT 6,40,000, not office furniture worth at least BDT 15,00,000.",
      bn: "সনদটি পাঁচ বছরের মধ্যে, কিন্তু এটি ৬,৪০,০০০ টাকার স্টেশনারির, অন্তত ১৫,০০,০০০ টাকার অফিস আসবাবপত্রের নয়।",
    },
    requirement: {
      en: "At least one public-sector office furniture contract in the last 5 years, valued at BDT 15,00,000 or more.",
      bn: "গত ৫ বছরে সরকারি খাতে অফিস আসবাবপত্রের অন্তত একটি চুক্তি, যার মূল্য ১৫,০০,০০০ টাকা বা তার বেশি।",
    },
    action: {
      en: "Look for a genuine furniture contract that meets the value, or ask a qualified person whether the stationery contract can be accepted. Do not alter the certificate.",
      bn: "মূল্য পূরণ করে এমন প্রকৃত আসবাবপত্রের চুক্তি খুঁজুন, অথবা স্টেশনারির চুক্তি গ্রহণযোগ্য কি না তা একজন যোগ্য ব্যক্তিকে জিজ্ঞাসা করুন। সনদ বদলাবেন না।",
    },
    comparison: [
      {
        label: { en: "What the sample tender asks for", bn: "নমুনা দরপত্র যা চায়" },
        value: {
          en: "Office furniture, at least BDT 15,00,000, within the last 5 years",
          bn: "অফিস আসবাবপত্র, অন্তত ১৫,০০,০০০ টাকা, গত ৫ বছরের মধ্যে",
        },
      },
      {
        label: { en: "What the sample certificate shows", bn: "নমুনা সনদে যা আছে" },
        value: {
          en: "Stationery, BDT 6,40,000, March–August 2023",
          bn: "স্টেশনারি, ৬,৪০,০০০ টাকা, মার্চ–আগস্ট ২০২৩",
        },
      },
    ],
    evidence: [
      {
        documentId: "doc-experience",
        pages: "1",
        documentName: { en: "Experience certificate", bn: "অভিজ্ঞতার সনদ" },
        excerpt: {
          en: "Goods: stationery. Contract value: BDT 6,40,000. Period: March 2023 – August 2023. Issuer: Sample District Office.",
          bn: "পণ্য: স্টেশনারি। চুক্তির মূল্য: ৬,৪০,০০০ টাকা। সময়: মার্চ ২০২৩ – আগস্ট ২০২৩। ইস্যুকারী: নমুনা জেলা অফিস।",
        },
        marks: ["goods", "value"],
      },
      {
        documentId: "doc-experience",
        pages: "2",
        documentName: { en: "Experience certificate", bn: "অভিজ্ঞতার সনদ" },
        excerpt: {
          en: "The second page is only a signature block. It does not add another contract.",
          bn: "দ্বিতীয় পৃষ্ঠা শুধু স্বাক্ষরস্থল। এখানে অন্য কোনো চুক্তি নেই।",
        },
      },
    ],
  },
  {
    id: "address",
    status: "inconsistent",
    title: { en: "Business address", bn: "ব্যবসার ঠিকানা" },
    summary: {
      en: "The trade licence, e-TIN and BIN use Dhanmondi. The experience certificate uses Green Road.",
      bn: "ট্রেড লাইসেন্স, ই-টিন ও বিআইএনে ধানমন্ডি। অভিজ্ঞতার সনদে গ্রিন রোড।",
    },
    requirement: {
      en: "Business address must be consistent across eligibility documents.",
      bn: "যোগ্যতার নথিগুলোতে ব্যবসার ঠিকানা সামঞ্জস্যপূর্ণ হতে হবে।",
    },
    action: {
      en: "Decide which address is the registered one and correct the outdated document through the proper issuer. Do not quietly rewrite a certificate to make the pages match.",
      bn: "কোন ঠিকানাটি নিবন্ধিত, তা ঠিক করুন এবং পুরনো নথিটি সঠিক ইস্যুকারীর মাধ্যমে সংশোধন করুন। মিল দেখাতে সনদ চুপিসারে বদলাবেন না।",
    },
    comparison: [
      {
        label: { en: "Trade licence, e-TIN and BIN", bn: "ট্রেড লাইসেন্স, ই-টিন ও বিআইএন" },
        value: {
          en: "House 42, Road 11, Dhanmondi, Dhaka 1205",
          bn: "বাড়ি ৪২, রোড ১১, ধানমন্ডি, ঢাকা ১২০৫",
        },
      },
      {
        label: { en: "Experience certificate", bn: "অভিজ্ঞতার সনদ" },
        value: {
          en: "18/B, Green Road, Dhaka 1205",
          bn: "১৮/বি, গ্রিন রোড, ঢাকা ১২০৫",
        },
      },
    ],
    evidence: [
      {
        documentId: "doc-trade",
        pages: "1",
        documentName: { en: "Trade licence", bn: "ট্রেড লাইসেন্স" },
        excerpt: {
          en: "House 42, Road 11, Dhanmondi, Dhaka 1205.",
          bn: "বাড়ি ৪২, রোড ১১, ধানমন্ডি, ঢাকা ১২০৫।",
        },
        marks: ["address"],
      },
      {
        documentId: "doc-tin",
        pages: "1",
        documentName: { en: "e-TIN certificate", bn: "ই-টিন সনদ" },
        excerpt: {
          en: "House 42, Road 11, Dhanmondi, Dhaka 1205.",
          bn: "বাড়ি ৪২, রোড ১১, ধানমন্ডি, ঢাকা ১২০৫।",
        },
        marks: ["address"],
      },
      {
        documentId: "doc-experience",
        pages: "1",
        documentName: { en: "Experience certificate", bn: "অভিজ্ঞতার সনদ" },
        excerpt: {
          en: "18/B, Green Road, Dhaka 1205.",
          bn: "১৮/বি, গ্রিন রোড, ঢাকা ১২০৫।",
        },
        marks: ["address"],
      },
    ],
  },
  {
    id: "signatory",
    status: "review",
    title: { en: "Authorised signatory", bn: "ক্ষমতাপ্রাপ্ত স্বাক্ষরকারী" },
    summary: {
      en: "The trade licence names Rahim Ahmed. The sample set has no signature specimen or authorisation letter, so a person needs to review this.",
      bn: "ট্রেড লাইসেন্সে রাহিম আহমেদের নাম আছে। নমুনা সেটে স্বাক্ষরের নমুনা বা ক্ষমতাপত্র নেই, তাই একজন মানুষকে এটি দেখতে হবে।",
    },
    requirement: {
      en: "Name of the person authorised to sign the application.",
      bn: "আবেদনে স্বাক্ষরের জন্য ক্ষমতাপ্রাপ্ত ব্যক্তির নাম।",
    },
    action: {
      en: "A colleague who knows the company should confirm who may sign. The demonstration does not decide authority.",
      bn: "প্রতিষ্ঠানকে চেনেন এমন একজন সহকর্মী নিশ্চিত করুন কে স্বাক্ষর করতে পারেন। এই প্রদর্শন ক্ষমতা নির্ধারণ করে না।",
    },
    evidence: [
      {
        documentId: "doc-trade",
        pages: "1",
        documentName: { en: "Trade licence", bn: "ট্রেড লাইসেন্স" },
        excerpt: {
          en: "Proprietor named on the sample: Rahim Ahmed. No signature specimen is included.",
          bn: "নমুনায় উল্লিখিত স্বত্বাধিকারী: রাহিম আহমেদ। স্বাক্ষরের নমুনা নেই।",
        },
        marks: ["signatory"],
      },
    ],
  },
];

export const sampleScore = {
  passed: 4,
  total: 8,
  matched: 4,
  missing: 1,
  mismatch: 1,
  inconsistent: 1,
  review: 1,
};

function assertSampleScore(): void {
  const count = (status: FindingStatus) =>
    findings.filter((finding) => finding.status === status).length;
  const aligned =
    count("matched") === sampleScore.matched &&
    count("missing") === sampleScore.missing &&
    count("mismatch") === sampleScore.mismatch &&
    count("inconsistent") === sampleScore.inconsistent &&
    count("review") === sampleScore.review &&
    findings.length === sampleScore.total &&
    sampleScore.passed === sampleScore.matched;
  if (!aligned) {
    throw new Error("Predefined sample score is out of sync with findings.");
  }
}

assertSampleScore();

export interface PricingPlan {
  id: string;
  featured: boolean;
  name: Copy;
  price: Copy;
  cadence: Copy;
  audience: Copy;
  points: Copy[];
}

export const pricingPlans: PricingPlan[] = [
  {
    id: "starter",
    featured: false,
    name: { en: "Free Starter", bn: "ফ্রি স্টার্টার" },
    price: { en: "BDT 0", bn: "০ টাকা" },
    cadence: { en: "Proposed", bn: "প্রস্তাবিত" },
    audience: {
      en: "For trying the workspace and reading one sample case.",
      bn: "ওয়ার্কস্পেস দেখা ও একটি নমুনা ঘটনা পড়ার জন্য।",
    },
    points: [
      {
        en: "Limited demonstration features",
        bn: "সীমিত প্রদর্শনী সুবিধা",
      },
      {
        en: "Sample company, vault and tender",
        bn: "নমুনা প্রতিষ্ঠান, ভল্ট ও দরপত্র",
      },
      {
        en: "No payment in this prototype",
        bn: "এই প্রোটোটাইপে কোনো পেমেন্ট নেই",
      },
    ],
  },
  {
    id: "per-application",
    featured: false,
    name: { en: "Pay per application", bn: "আবেদনপ্রতি মূল্য" },
    price: { en: "BDT 199", bn: "১৯৯ টাকা" },
    cadence: { en: "Proposed, per application", bn: "প্রস্তাবিত, প্রতি আবেদন" },
    audience: {
      en: "For an SME that bids occasionally.",
      bn: "মাঝে মাঝে দর দেয় এমন এসএমইয়ের জন্য।",
    },
    points: [
      {
        en: "One readiness review for a single application",
        bn: "একটি আবেদনের জন্য একবার প্রস্তুতি পর্যালোচনা",
      },
      {
        en: "Report and form-preparation preview",
        bn: "প্রতিবেদন ও ফরম প্রস্তুতির প্রিভিউ",
      },
      {
        en: "Proposed for market validation",
        bn: "বাজার যাচাইয়ের জন্য প্রস্তাবিত",
      },
    ],
  },
  {
    id: "professional",
    featured: true,
    name: { en: "SME Professional", bn: "এসএমই প্রফেশনাল" },
    price: { en: "BDT 999", bn: "৯৯৯ টাকা" },
    cadence: { en: "Proposed, per month", bn: "প্রস্তাবিত, প্রতি মাস" },
    audience: {
      en: "For a supplier that prepares bids through the month.",
      bn: "মাসজুড়ে দর প্রস্তুত করে এমন সরবরাহকারীর জন্য।",
    },
    points: [
      {
        en: "Up to 10 applications a month",
        bn: "মাসে সর্বোচ্চ ১০টি আবেদন",
      },
      {
        en: "Shared document vault for the team",
        bn: "দলের জন্য ভাগাভাগি নথি ভল্ট",
      },
      {
        en: "Bilingual workspace",
        bn: "দ্বিভাষিক ওয়ার্কস্পেস",
      },
    ],
  },
];

export const sdgPoints: Copy[] = [
  {
    en: "Primary alignment is UN SDG 8, Target 8.3: policies that support productive activity, entrepreneurship and the growth of micro, small and medium enterprises.",
    bn: "মূল সামঞ্জস্য জাতিসংঘের এসডিজি ৮, লক্ষ্য ৮.৩: উৎপাদনশীল কাজ, উদ্যোক্তা এবং ক্ষুদ্র, ছোট ও মাঝারি প্রতিষ্ঠানের প্রবৃদ্ধিকে সহায়তা করে এমন নীতি।",
  },
  {
    en: "DolilPilot is aimed at the administrative barrier that keeps formal SMEs from preparing public-procurement applications.",
    bn: "দলিলপাইলট সেই প্রশাসনিক বাধাকে লক্ষ্য করে, যার কারণে নিবন্ধিত এসএমইগুলো সরকারি ক্রয়ের আবেদন প্রস্তুত করতে হিমশিম খায়।",
  },
  {
    en: "It does not create jobs, lend money, certify eligibility or replace BPPA and e-GP.",
    bn: "এটি চাকরি তৈরি করে না, ঋণ দেয় না, যোগ্যতা প্রত্যয়ন করে না এবং বিপিপিএ বা ই-জিপিকে প্রতিস্থাপন করে না।",
  },
];

export interface HistoryApplication {
  id: string;
  title: Copy;
  reference: string;
  date: string;
  status: Copy;
  matched: number | null;
  unresolved: number | null;
  reportTenderId: string | null;
}

export const applicationHistory: HistoryApplication[] = [
  {
    id: "hist-furniture",
    title: {
      en: "Supply of office furniture and workstation equipment",
      bn: "অফিস আসবাবপত্র ও ওয়ার্কস্টেশন সরঞ্জাম সরবরাহ",
    },
    reference: "DEMO-EGP-2026-OF-0142",
    date: "28 Nov 2026",
    status: { en: "Sample report ready", bn: "নমুনা প্রতিবেদন প্রস্তুত" },
    matched: sampleScore.matched,
    unresolved: sampleScore.total - sampleScore.matched,
    reportTenderId: FURNITURE_TENDER_ID,
  },
  {
    id: "hist-computers",
    title: {
      en: "Supply of desktop computers and UPS units",
      bn: "ডেস্কটপ কম্পিউটার ও ইউপিএস সরবরাহ",
    },
    reference: "DEMO-EGP-2026-IT-0088",
    date: "02 Dec 2026",
    status: {
      en: "Unavailable in this prototype",
      bn: "এই প্রোটোটাইপে নেই",
    },
    matched: null,
    unresolved: null,
    reportTenderId: null,
  },
  {
    id: "hist-stationery",
    title: { en: "Supply of office stationery", bn: "অফিস স্টেশনারি সরবরাহ" },
    reference: "DEMO-EGP-2025-ST-0310",
    date: "14 Sep 2025",
    status: {
      en: "Closed sample · report not stored",
      bn: "বন্ধ নমুনা · প্রতিবেদন রাখা হয়নি",
    },
    matched: null,
    unresolved: null,
    reportTenderId: null,
  },
];
