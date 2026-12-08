import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { JSDOM } from "jsdom";
import { describe, expect, it } from "vitest";

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..");

function loadPage(filename: string): Document {
  const html = readFileSync(join(repoRoot, filename), "utf-8");
  return new JSDOM(html).window.document;
}

function findField(
  document: Document,
  options: { label: RegExp; control?: "input" | "textarea" },
): HTMLElement | null {
  const labels = Array.from(document.querySelectorAll("label"));
  const label = labels.find((node) =>
    options.label.test(node.textContent?.trim() ?? ""),
  );
  if (!label) {
    return null;
  }
  const controlId = label.getAttribute("for");
  if (controlId) {
    const control = document.getElementById(controlId);
    if (control) {
      return control as HTMLElement;
    }
  }
  const nested = label.querySelector("input, textarea");
  return nested as HTMLElement | null;
}

describe("contact page", () => {
  it("AC-1 Visitors can open the contact form page from the site navigation", () => {
    const document = loadPage("index.html");
    const navLink = Array.from(document.querySelectorAll("nav a, header a")).find(
      (anchor) => /contact/i.test(anchor.textContent ?? ""),
    );

    expect(navLink).toBeDefined();
    const href = navLink?.getAttribute("href") ?? "";
    expect(href).toMatch(/contact/);
  });

  it("AC-2 The form accepts a name, email address, and message", () => {
    const document = loadPage("contact.html");
    const form = document.querySelector("form");
    expect(form).not.toBeNull();

    const nameField = findField(document, { label: /name/i });
    const emailField = findField(document, { label: /email/i });
    const messageField = findField(document, { label: /message/i });

    expect(nameField?.tagName.toLowerCase()).toBe("input");
    expect(emailField?.getAttribute("type")).toBe("email");
    expect(messageField?.tagName.toLowerCase()).toBe("textarea");

    const submit = form?.querySelector(
      'button[type="submit"], input[type="submit"]',
    );
    expect(submit).not.toBeNull();
  });
});