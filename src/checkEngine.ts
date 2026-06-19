import type { CheckResult, PracticeDocument } from "./types";

const LOW_CONFIDENCE_THRESHOLD = 0.7;

export function runDocumentChecks(document: PracticeDocument): CheckResult[] {
  const results: CheckResult[] = [];
  const missingRequired = document.fields.filter(
    (field) => field.required && !field.value
  );
  const lowConfidence = document.fields.filter(
    (field) => field.confidence < LOW_CONFIDENCE_THRESHOLD
  );
  const fieldsById = new Map(document.fields.map((field) => [field.id, field]));

  if (missingRequired.length > 0) {
    results.push({
      id: "missing-required",
      category: "Completeness",
      severity: "fail",
      title: `${missingRequired.length} required field${missingRequired.length === 1 ? "" : "s"} missing`,
      detail: missingRequired.map((field) => field.label).join(", "),
      fieldIds: missingRequired.map((field) => field.id)
    });
  } else {
    results.push({
      id: "required-fields-present",
      category: "Completeness",
      severity: "pass",
      title: "Required fields captured",
      detail: "All required fields for this document type have extracted values.",
      fieldIds: []
    });
  }

  if (lowConfidence.length > 0) {
    results.push({
      id: "low-confidence-fields",
      category: "Consistency",
      severity: "warn",
      title: `${lowConfidence.length} field${lowConfidence.length === 1 ? "" : "s"} need source review`,
      detail: lowConfidence
        .map((field) => `${field.label} (${Math.round(field.confidence * 100)}%)`)
        .join(", "),
      fieldIds: lowConfidence.map((field) => field.id)
    });
  } else {
    results.push({
      id: "confidence-clear",
      category: "Consistency",
      severity: "pass",
      title: "Confidence levels look consistent",
      detail: "No extracted field is below the local review threshold.",
      fieldIds: []
    });
  }

  if (document.type === "Insurance card") {
    const groupNumber = fieldsById.get("group-number");
    results.push({
      id: "insurance-readiness",
      category: "Billing readiness",
      severity: groupNumber?.value ? "pass" : "fail",
      title: groupNumber?.value
        ? "Insurance card has routing fields"
        : "Benefits verification blocked",
      detail: groupNumber?.value
        ? "Member ID, payer, and group fields are available for verification."
        : "Group number is missing or unreadable, so benefits verification needs manual cleanup.",
      fieldIds: groupNumber?.value ? [] : ["group-number"]
    });
  } else {
    const insuranceId = fieldsById.get("insurance-id");
    results.push({
      id: "billing-readiness",
      category: "Billing readiness",
      severity: insuranceId?.value ? "pass" : "warn",
      title: insuranceId?.value
        ? "Billing identifiers available"
        : "Billing identifiers incomplete",
      detail: insuranceId?.value
        ? "The local stub found an insurance identifier in the extracted fields."
        : "A member ID is missing from this packet and should be added before billing handoff.",
      fieldIds: insuranceId?.value ? [] : ["insurance-id"]
    });
  }

  const followUpField = fieldsById.get("follow-up");
  const referralReason = fieldsById.get("diagnosis")?.value?.toLowerCase() ?? "";
  const riskTerms = ["abnormal", "worsens", "fall", "urgent"];
  const hasRiskLanguage =
    riskTerms.some((term) => referralReason.includes(term)) ||
    riskTerms.some((term) => followUpField?.value?.toLowerCase().includes(term));

  results.push({
    id: "follow-up-risk",
    category: "Follow-up risk",
    severity: hasRiskLanguage || document.priority === "urgent" ? "warn" : "pass",
    title:
      hasRiskLanguage || document.priority === "urgent"
        ? "Follow-up attention recommended"
        : "No follow-up risk language found",
    detail:
      hasRiskLanguage || document.priority === "urgent"
        ? "The local rule set found urgency or follow-up language that should stay visible during review."
        : "The deterministic local rules did not find urgent or follow-up language in the extracted fields.",
    fieldIds: [followUpField?.id, fieldsById.get("diagnosis")?.id].filter(
      Boolean
    ) as string[]
  });

  return results;
}

export function summarizeChecks(results: CheckResult[]) {
  return {
    fail: results.filter((result) => result.severity === "fail").length,
    warn: results.filter((result) => result.severity === "warn").length,
    pass: results.filter((result) => result.severity === "pass").length
  };
}
