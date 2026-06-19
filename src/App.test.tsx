import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { App } from "./App";

describe("App", () => {
  it("renders the digitization workflow and updates review status", () => {
    render(<App />);

    expect(screen.getByLabelText("Document queue")).toBeInTheDocument();
    expect(screen.getByLabelText("Digitization detail")).toBeInTheDocument();
    expect(screen.getByLabelText("AI checks")).toBeInTheDocument();
    expect(screen.getByText("Local AI checks")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /mark reviewed/i }));

    expect(
      within(screen.getByLabelText("Digitization detail")).getByText("Ready")
    ).toBeInTheDocument();
  });
});
