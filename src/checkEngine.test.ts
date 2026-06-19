import { describe, expect, it } from "vitest";
import { runDocumentChecks, summarizeChecks } from "./checkEngine";
import { practiceDocuments } from "./data/documents";

describe("runDocumentChecks", () => {
  it("flags missing required fields and billing blockers deterministically", () => {
    const insuranceCard = practiceDocuments.find(
      (document) => document.id === "doc-card-7730"
    );

    expect(insuranceCard).toBeDefined();
    const results = runDocumentChecks(insuranceCard!);

    expect(results).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: "missing-required",
          severity: "fail",
          fieldIds: expect.arrayContaining(["group-number"])
        }),
        expect.objectContaining({
          id: "insurance-readiness",
          severity: "fail",
          fieldIds: ["group-number"]
        })
      ])
    );
    expect(summarizeChecks(results).fail).toBe(2);
  });

  it("passes required-field completeness for a ready intake packet", () => {
    const intake = practiceDocuments.find(
      (document) => document.id === "doc-intake-2218"
    );

    expect(intake).toBeDefined();
    const results = runDocumentChecks(intake!);

    expect(results).toContainEqual(
      expect.objectContaining({
        id: "required-fields-present",
        severity: "pass"
      })
    );
    expect(summarizeChecks(results).fail).toBe(0);
  });
});
