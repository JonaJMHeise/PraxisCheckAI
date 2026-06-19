export type DocumentStatus = "needs-review" | "ready" | "blocked";

export type DocumentType =
  | "Referral"
  | "Intake form"
  | "Insurance card"
  | "Clinical note";

export type ExtractedField = {
  id: string;
  label: string;
  value: string | null;
  confidence: number;
  sourceSnippet: string;
  required?: boolean;
};

export type PracticeDocument = {
  id: string;
  type: DocumentType;
  patientLabel: string;
  submittedAt: string;
  owner: string;
  status: DocumentStatus;
  priority: "standard" | "urgent";
  source: string;
  fields: ExtractedField[];
};

export type CheckCategory =
  | "Completeness"
  | "Consistency"
  | "Billing readiness"
  | "Follow-up risk";

export type CheckSeverity = "pass" | "warn" | "fail";

export type CheckResult = {
  id: string;
  category: CheckCategory;
  severity: CheckSeverity;
  title: string;
  detail: string;
  fieldIds: string[];
};
