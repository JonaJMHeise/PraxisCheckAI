import type { PracticeDocument } from "../types";

export const practiceDocuments: PracticeDocument[] = [
  {
    id: "doc-ref-1042",
    type: "Referral",
    patientLabel: "Demo patient A",
    submittedAt: "Today, 08:12",
    owner: "Front desk",
    status: "needs-review",
    priority: "urgent",
    source: "Fax inbox / Northside Family Care",
    fields: [
      {
        id: "patient-name",
        label: "Patient name",
        value: "Demo patient A",
        confidence: 0.97,
        required: true,
        sourceSnippet: "Patient: Demo patient A"
      },
      {
        id: "date-of-birth",
        label: "Date of birth",
        value: "1984-03-18",
        confidence: 0.91,
        required: true,
        sourceSnippet: "DOB 03/18/1984"
      },
      {
        id: "referring-provider",
        label: "Referring provider",
        value: "Northside Family Care",
        confidence: 0.88,
        required: true,
        sourceSnippet: "From: Northside Family Care"
      },
      {
        id: "diagnosis",
        label: "Reason for referral",
        value: "Follow-up for abnormal glucose labs",
        confidence: 0.76,
        required: true,
        sourceSnippet: "Reason: abnormal glucose, needs endocrinology follow up"
      },
      {
        id: "insurance-id",
        label: "Insurance member ID",
        value: null,
        confidence: 0.22,
        required: true,
        sourceSnippet: "Insurance copy not attached"
      },
      {
        id: "requested-service",
        label: "Requested service",
        value: "Endocrinology consult",
        confidence: 0.81,
        required: true,
        sourceSnippet: "Service requested: Endocrinology consult"
      }
    ]
  },
  {
    id: "doc-intake-2218",
    type: "Intake form",
    patientLabel: "Demo patient B",
    submittedAt: "Today, 09:34",
    owner: "Intake team",
    status: "ready",
    priority: "standard",
    source: "Patient portal upload",
    fields: [
      {
        id: "patient-name",
        label: "Patient name",
        value: "Demo patient B",
        confidence: 0.99,
        required: true,
        sourceSnippet: "Name: Demo patient B"
      },
      {
        id: "date-of-birth",
        label: "Date of birth",
        value: "1971-11-02",
        confidence: 0.94,
        required: true,
        sourceSnippet: "DOB: 11/02/1971"
      },
      {
        id: "phone",
        label: "Phone",
        value: "(555) 017-4418",
        confidence: 0.93,
        required: true,
        sourceSnippet: "Preferred phone: 555-017-4418"
      },
      {
        id: "medication-list",
        label: "Medication list",
        value: "Attached",
        confidence: 0.89,
        required: true,
        sourceSnippet: "Medications: see attached list"
      },
      {
        id: "insurance-id",
        label: "Insurance member ID",
        value: "DEMO-74219",
        confidence: 0.92,
        required: true,
        sourceSnippet: "Member ID: DEMO-74219"
      }
    ]
  },
  {
    id: "doc-card-7730",
    type: "Insurance card",
    patientLabel: "Demo patient C",
    submittedAt: "Yesterday, 16:20",
    owner: "Benefits desk",
    status: "blocked",
    priority: "standard",
    source: "Scanned paper intake packet",
    fields: [
      {
        id: "patient-name",
        label: "Patient name",
        value: "Demo patient C",
        confidence: 0.85,
        required: true,
        sourceSnippet: "Name: Demo patient C"
      },
      {
        id: "insurance-id",
        label: "Insurance member ID",
        value: "DEMO-31800",
        confidence: 0.47,
        required: true,
        sourceSnippet: "Member: DEMO-31?00"
      },
      {
        id: "group-number",
        label: "Group number",
        value: null,
        confidence: 0.18,
        required: true,
        sourceSnippet: "Group field cropped at scan edge"
      },
      {
        id: "payer-name",
        label: "Payer name",
        value: "Community Example Health",
        confidence: 0.9,
        required: true,
        sourceSnippet: "Community Example Health"
      }
    ]
  },
  {
    id: "doc-note-5094",
    type: "Clinical note",
    patientLabel: "Demo patient D",
    submittedAt: "Yesterday, 11:05",
    owner: "Clinical review",
    status: "needs-review",
    priority: "standard",
    source: "Referral packet attachment",
    fields: [
      {
        id: "patient-name",
        label: "Patient name",
        value: "Demo patient D",
        confidence: 0.96,
        required: true,
        sourceSnippet: "Demo patient D seen for follow-up"
      },
      {
        id: "encounter-date",
        label: "Encounter date",
        value: "2026-06-12",
        confidence: 0.88,
        required: true,
        sourceSnippet: "Visit date 06/12/2026"
      },
      {
        id: "diagnosis",
        label: "Assessment",
        value: "Persistent shoulder pain after fall",
        confidence: 0.84,
        required: true,
        sourceSnippet: "Assessment: persistent shoulder pain after fall"
      },
      {
        id: "follow-up",
        label: "Follow-up instruction",
        value: "Call patient if pain worsens",
        confidence: 0.72,
        required: false,
        sourceSnippet: "Call if worsening or new symptoms"
      },
      {
        id: "billing-code",
        label: "Suggested billing code",
        value: null,
        confidence: 0.1,
        required: false,
        sourceSnippet: "No billing code present in source"
      }
    ]
  }
];
