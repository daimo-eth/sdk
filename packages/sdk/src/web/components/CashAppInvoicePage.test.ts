// @vitest-environment happy-dom
import QRCode from "qrcode";
import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, test, vi } from "vitest";

import { ExchangePage } from "./ExchangePage.js";

const invoice = "lnbc50u1" + "qpzry9x8gf2tvdw0s3jn54khce6mua7l".repeat(12);
const props = {
  node: {
    type: "CashApp",
    id: "CashApp",
    title: "Cash App",
    minimumUsd: 1,
    maximumUsd: 1000,
  } as const,
  amountUsd: 5,
  exchangeUrl: "https://example.com/r/redirect",
  lightningInvoice: invoice,
  waitingMessage: "Legacy handoff",
  baseUrl: "https://example.com",
  onBack: () => {},
};

function render(platform: "ios" | "desktop") {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const container = document.createElement("div");
  const root = createRoot(container);
  act(() => root.render(createElement(ExchangePage, { ...props, platform })));
  return { container, unmount: () => act(() => root.unmount()) };
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

test("mobile copies the entire invoice and confirms the copy", async () => {
  const writeText = vi
    .spyOn(navigator.clipboard, "writeText")
    .mockResolvedValue(undefined);
  const open = vi.spyOn(window, "open");
  const { container, unmount } = render("ios");
  try {
    expect(container.querySelector("input")?.value).toBe(invoice);
    const action = [...container.querySelectorAll("button")].find(
      (button) => button.textContent === "Copy Lightning invoice",
    );
    expect(action).toBeDefined();
    await act(async () => action!.click());
    expect(writeText).toHaveBeenCalledWith(invoice);
    expect(action?.textContent).toBe("Copied");
    expect(open).not.toHaveBeenCalled();
  } finally {
    unmount();
  }
});

test("desktop QR contains the same raw invoice as the clipboard", () => {
  const { container, unmount } = render("desktop");
  try {
    const svg = container.querySelector('[data-qr-variant="compact"]');
    const matrix = QRCode.create(invoice, {
      errorCorrectionLevel: "L",
    }).modules;
    const darkCells = new Set(
      svg
        ?.querySelector("path")
        ?.getAttribute("d")
        ?.match(/M\d+ \d+/g),
    );
    for (let row = 0; row < matrix.size; row++) {
      for (let col = 0; col < matrix.size; col++) {
        expect(darkCells.has(`M${col + 4} ${row + 4}`)).toBe(
          Boolean(matrix.get(row, col)),
        );
      }
    }
    expect(container.textContent).toContain(
      "Scan this QR code inside Cash App.",
    );
    expect(container.textContent).toContain("Pay $5.00 with Cash App");
  } finally {
    unmount();
  }
});
