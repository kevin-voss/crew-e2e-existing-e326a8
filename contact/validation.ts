export type ContactFormFields = {
  name: string;
  email: string;
  message: string;
};

export type ContactFormValidationResult =
  | { ok: true }
  | {
      ok: false;
      errors: Partial<Record<keyof ContactFormFields, string>>;
    };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(
  fields: ContactFormFields,
): ContactFormValidationResult {
  const errors: Partial<Record<keyof ContactFormFields, string>> = {};

  if (!fields.name.trim()) {
    errors.name = "Please enter your name.";
  }

  if (!fields.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(fields.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!fields.message.trim()) {
    errors.message = "Please enter your message.";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return { ok: true };
}