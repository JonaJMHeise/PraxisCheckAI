import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
  Flag,
  ShieldCheck,
  Stethoscope
} from "lucide-react";
import { runDocumentChecks, summarizeChecks } from "./checkEngine";
import { practiceDocuments } from "./data/documents";
import type {
  CheckResult,
  CheckSeverity,
  DocumentStatus,
  PracticeDocument
} from "./types";

const statusLabels: Record<DocumentStatus, string> = {
  "needs-review": "Needs review",
  ready: "Ready",
  blocked: "Blocked"
};

const severityIcons: Record<CheckSeverity, typeof CheckCircle2> = {
  pass: CheckCircle2,
  warn: AlertTriangle,
  fail: Flag
};

export function App() {
  const [selectedId, setSelectedId] = useState(practiceDocuments[0].id);
  const [workflowOverrides, setWorkflowOverrides] = useState<
    Record<string, DocumentStatus>
  >({});

  const selectedDocument = practiceDocuments.find(
    (document) => document.id === selectedId
  )!;
  const currentStatus =
    workflowOverrides[selectedDocument.id] ?? selectedDocument.status;
  const checks = useMemo(
    () => runDocumentChecks(selectedDocument),
    [selectedDocument]
  );
  const summary = summarizeChecks(checks);

  function setWorkflowStatus(status: DocumentStatus) {
    setWorkflowOverrides((overrides) => ({
      ...overrides,
      [selectedDocument.id]: status
    }));
  }

  return (
    <main className="app-shell">
      <header className="topbar" aria-label="Application summary">
        <div className="brand-lockup">
          <span className="brand-mark" aria-hidden="true">
            <Stethoscope size={20} />
          </span>
          <div>
            <p className="eyebrow">PraxisCheck AI</p>
            <h1>Practice document review</h1>
          </div>
        </div>
        <div className="topbar-metrics" aria-label="Queue metrics">
          <Metric label="Needs review" value="2" tone="warn" />
          <Metric label="Ready" value="1" tone="pass" />
          <Metric label="Blocked" value="1" tone="fail" />
        </div>
      </header>

      <section className="workspace" aria-label="Practice digitization workflow">
        <aside className="queue-panel" aria-label="Document queue">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Document queue</p>
              <h2>Today&apos;s intake</h2>
            </div>
            <span className="queue-count">{practiceDocuments.length}</span>
          </div>
          <div className="queue-list">
            {practiceDocuments.map((document) => (
              <QueueItem
                key={document.id}
                document={document}
                selected={document.id === selectedId}
                status={workflowOverrides[document.id] ?? document.status}
                onSelect={() => setSelectedId(document.id)}
              />
            ))}
          </div>
        </aside>

        <section className="detail-panel" aria-label="Digitization detail">
          <div className="detail-head">
            <div>
              <p className="eyebrow">{selectedDocument.type}</p>
              <h2>{selectedDocument.patientLabel}</h2>
              <p className="muted">
                {selectedDocument.source} · {selectedDocument.submittedAt}
              </p>
            </div>
            <StatusBadge status={currentStatus} />
          </div>

          <div className="source-ribbon" aria-label="Document source summary">
            <FileSearch size={18} />
            <span>Extracted fields are local demo data with source snippets.</span>
          </div>

          <div className="field-grid">
            {selectedDocument.fields.map((field) => (
              <article className="field-tile" key={field.id}>
                <div className="field-topline">
                  <span>{field.label}</span>
                  <ConfidencePill confidence={field.confidence} />
                </div>
                <p className={field.value ? "field-value" : "field-missing"}>
                  {field.value ?? "Missing"}
                </p>
                <blockquote>{field.sourceSnippet}</blockquote>
              </article>
            ))}
          </div>

          <div className="workflow-actions" aria-label="Review actions">
            <button type="button" onClick={() => setWorkflowStatus("ready")}>
              <ClipboardCheck size={18} />
              Mark reviewed
            </button>
            <button type="button" onClick={() => setWorkflowStatus("blocked")}>
              <Flag size={18} />
              Flag follow-up
            </button>
          </div>
        </section>

        <aside className="checks-panel" aria-label="AI checks">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Local AI checks</p>
              <h2>Review findings</h2>
            </div>
            <ShieldCheck size={24} aria-hidden="true" />
          </div>
          <div className="check-summary" aria-label="Check summary">
            <Metric label="Passed" value={String(summary.pass)} tone="pass" />
            <Metric label="Warn" value={String(summary.warn)} tone="warn" />
            <Metric label="Fail" value={String(summary.fail)} tone="fail" />
          </div>
          <div className="check-list">
            {checks.map((check) => (
              <CheckCard key={check.id} check={check} />
            ))}
          </div>
        </aside>
      </section>
    </main>
  );
}

function Metric({
  label,
  value,
  tone
}: {
  label: string;
  value: string;
  tone: "pass" | "warn" | "fail";
}) {
  return (
    <div className={`metric metric-${tone}`}>
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

function QueueItem({
  document,
  selected,
  status,
  onSelect
}: {
  document: PracticeDocument;
  selected: boolean;
  status: DocumentStatus;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      className={`queue-item ${selected ? "selected" : ""}`}
      onClick={onSelect}
      aria-pressed={selected}
    >
      <span className={`status-rail rail-${status}`} aria-hidden="true" />
      <span className="queue-main">
        <span className="queue-title">
          {document.type}
          {document.priority === "urgent" ? (
            <span className="urgent-tag">Urgent</span>
          ) : null}
        </span>
        <span>{document.patientLabel}</span>
        <span className="muted">{document.owner}</span>
      </span>
      <ArrowUpRight size={16} aria-hidden="true" />
    </button>
  );
}

function StatusBadge({ status }: { status: DocumentStatus }) {
  return <span className={`status-badge badge-${status}`}>{statusLabels[status]}</span>;
}

function ConfidencePill({ confidence }: { confidence: number }) {
  const percent = Math.round(confidence * 100);
  const tone = confidence < 0.7 ? "fail" : confidence < 0.85 ? "warn" : "pass";

  return <span className={`confidence confidence-${tone}`}>{percent}%</span>;
}

function CheckCard({ check }: { check: CheckResult }) {
  const Icon = severityIcons[check.severity];

  return (
    <article className={`check-card check-${check.severity}`}>
      <div className="check-icon" aria-hidden="true">
        <Icon size={18} />
      </div>
      <div>
        <p className="check-category">{check.category}</p>
        <h3>{check.title}</h3>
        <p>{check.detail}</p>
      </div>
    </article>
  );
}
