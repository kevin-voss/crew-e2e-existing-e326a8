import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { JSDOM } from "jsdom";
import { describe, expect, it } from "vitest";

import { bindContactForm } from "./form-init";

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..");

function withDomGlobals<T>(window: Window, run: () => T): T {
  const globals = window as unknown as Record<string, unknown>;
  const previous = new Map<string, unknown>();
  for (const key of [
    "HTMLElement",
    "HTMLInputElement",
    "HTMLTextAreaElement",
    "HTMLFormElement",
    "Event",
  ]) {
    previous.set(key, (globalThis as Record<string, unknown>)[key]);
    (globalThis as Record<string, unknown>)[key] = globals[key];
  }
  try {
    return run();
  } finally {
    for (const [key, value] of previous) {
      (globalThis as Record<string, unknown>)[key] = value;
    }
  }
}

function loadDocument(filename: string): Document {
  const html = readFileSync(join(repoRoot, filename), "utf-8");
  return new JSDOM(html, {
    url: `http://localhost/${filename}`,
  }).window.document;
}

function loadBoundContactForm(): {
  document: Document;
  form: HTMLFormElement;
  window: Window;
} {
  const html = readFileSync(join(repoRoot, "contact.html"), "utf-8");
  const dom = new JSDOM(html, {
    url: "http://localhost/contact.html",
  });
  const { window } = dom;
  const document = window.document;
  const form = document.querySelector<HTMLFormElement>("#contact-form");
  if (!form) {
    throw new Error("contact form not found");
  }
  withDomGlobals(window, () => {
    bindContactForm(form);
  });
  return { document, form, window };
}

function fieldByLabel(document: Document, labelPattern: RegExp): HTMLElement {
  const label = Array.from(document.querySelectorAll("label")).find((node) =>
    labelPattern.test(node.textContent?.trim() ?? ""),
  );
  if (!label) {
    throw new Error(`label matching ${labelPattern} not found`);
  }
  const controlId = label.getAttribute("for");
  if (!controlId) {
    throw new Error(`label for ${labelPattern} has no for attribute`);
  }
  const control = document.getElementById(controlId);
  if (!control) {
    throw new Error(`control ${controlId} not found`);
  }
  return control as HTMLElement;
}

describe("contact form journey", () => {
  it("AC-1 Visitors can open the contact form page from the site navigation", () => {
    const home = loadDocument("index.html");
    const contactLink = Array.from(home.querySelectorAll("nav a")).find((a) =>
      /contact/i.test(a.textContent ?? ""),
    );
    expect(contactLink).toBeDefined();

    const href = contactLink?.getAttribute("href") ?? "";
    expect(href).toMatch(/contact\.html/);

    const contactPage = loadDocument("contact.html");
    const heading = contactPage.querySelector("main h1");
    expect(heading?.textContent?.trim()).toMatch(/contact us/i);
  });

  it("AC-2 The form accepts a name, email address, and message", () => {
    const { document } = loadBoundContactForm();

    const name = fieldByLabel(document, /^name$/i) as HTMLInputElement;
    const email = fieldByLabel(document, /email address/i) as HTMLInputElement;
    const message = fieldByLabel(document, /^message$/i) as HTMLTextAreaElement;

    name.value = "Alex Green";
    email.value = "alex.green@example.com";
    message.value = "Which herbs grow well in partial shade?";

    expect(name.value).toBe("Alex Green");
    expect(email.value).toBe("alex.green@example.com");
    expect(message.value).toBe("Which herbs grow well in partial shade?");
  });

  it("AC-3 The page shows clear validation feedback for missing fields or an invalid email address", () => {
    const { document, form, window } = loadBoundContactForm();

    withDomGlobals(window, () => {
      form.requestSubmit();
    });

    const nameError = document.querySelector<HTMLElement>("#name-error");
    const emailError = document.querySelector<HTMLElement>("#email-error");
    const messageError = document.querySelector<HTMLElement>("#message-error");

    expect(nameError?.hidden).toBe(false);
    expect(nameError?.textContent).toMatch(/enter|name/i);
    expect(emailError?.hidden).toBe(false);
    expect(emailError?.textContent).toMatch(/enter|email/i);
    expect(messageError?.hidden).toBe(false);
    expect(messageError?.textContent).toMatch(/enter|message/i);

    const name = fieldByLabel(document, /^name$/i) as HTMLInputElement;
    const email = fieldByLabel(document, /email address/i) as HTMLInputElement;
    const message = fieldByLabel(document, /^message$/i) as HTMLTextAreaElement;

    name.value = "Jordan Lee";
    email.value = "not-valid-email";
    message.value = "I would like plant care tips.";

    withDomGlobals(window, () => {
      form.requestSubmit();
    });

    expect(emailError?.hidden).toBe(false);
    expect(emailError?.textContent).toMatch(/valid email/i);
    expect(nameError?.hidden).toBe(true);
    expect(messageError?.hidden).toBe(true);
  });

  it("AC-4 The page shows a clear result after submission without claiming delivery when no working destination is configured", () => {
    const { document, form, window } = loadBoundContactForm();

    const name = fieldByLabel(document, /^name$/i) as HTMLInputElement;
    const email = fieldByLabel(document, /email address/i) as HTMLInputElement;
    const message = fieldByLabel(document, /^message$/i) as HTMLTextAreaElement;

    name.value = "Sam Rivera";
    email.value = "sam.rivera@example.com";
    message.value = "Do you carry native wildflower seeds?";

    withDomGlobals(window, () => {
      form.requestSubmit();
    });

    const result = document.querySelector<HTMLElement>("#contact-result");
    expect(result?.hidden).toBe(false);
    const text = result?.textContent ?? "";
    expect(text).toMatch(/thank/i);
    expect(text.toLowerCase()).not.toMatch(
      /\b(sent to|emailed|delivered|in your inbox)\b/,
    );
  });
});