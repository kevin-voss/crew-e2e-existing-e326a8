import { validateContactForm } from "./validation.js";
import { describeContactSubmissionResult } from "./submission.js";

const DESTINATION_CONFIGURED = false;

function showFieldErrors(
  form: HTMLFormElement,
  errors: Partial<Record<"name" | "email" | "message", string>>,
): void {
  for (const fieldName of ["name", "email", "message"] as const) {
    const control = form.elements.namedItem(fieldName);
    const errorId = `${fieldName}-error`;
    const errorNode = form.querySelector(`#${errorId}`);

    if (!(control instanceof HTMLElement) || !(errorNode instanceof HTMLElement)) {
      continue;
    }

    const message = errors[fieldName];
    if (message) {
      errorNode.textContent = message;
      errorNode.hidden = false;
      control.setAttribute("aria-invalid", "true");
      control.setAttribute("aria-describedby", errorId);
    } else {
      errorNode.textContent = "";
      errorNode.hidden = true;
      control.removeAttribute("aria-invalid");
      control.removeAttribute("aria-describedby");
    }
  }
}

function clearResultBanner(form: HTMLFormElement): void {
  const banner = form.querySelector("#contact-result");
  if (banner instanceof HTMLElement) {
    banner.textContent = "";
    banner.hidden = true;
  }
}

export function bindContactForm(form: HTMLFormElement): void {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearResultBanner(form);

    const nameControl = form.elements.namedItem("name");
    const emailControl = form.elements.namedItem("email");
    const messageControl = form.elements.namedItem("message");

    const name =
      nameControl instanceof HTMLInputElement ? nameControl.value : "";
    const email =
      emailControl instanceof HTMLInputElement ? emailControl.value : "";
    const message =
      messageControl instanceof HTMLTextAreaElement ? messageControl.value : "";

    const validation = validateContactForm({ name, email, message });
    if (!validation.ok) {
      showFieldErrors(form, validation.errors);
      return;
    }

    showFieldErrors(form, {});
    const banner = form.querySelector("#contact-result");
    if (banner instanceof HTMLElement) {
      banner.textContent = describeContactSubmissionResult({
        destinationConfigured: DESTINATION_CONFIGURED,
      });
      banner.hidden = false;
    }
    form.reset();
  });
}

if (typeof document !== "undefined") {
  const form = document.querySelector<HTMLFormElement>("#contact-form");
  if (form) {
    bindContactForm(form);
  }
}