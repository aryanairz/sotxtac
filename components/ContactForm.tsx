"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, Send } from "lucide-react";

// TODO: Connect form to email service (Formspree, Resend, etc.)

// Tighter than HTML5's built-in <input type="email"> — that one accepts
// "foo@bar" with no TLD. This requires text@text.tld with no whitespace.
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Errors = {
  firstName?: string;
  lastName?: string;
  email?: string;
  message?: string;
};

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  const validate = (): Errors => {
    const next: Errors = {};
    if (!firstName.trim()) next.firstName = "First name is required.";
    if (!lastName.trim()) next.lastName = "Last name is required.";

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      next.email = "Email is required.";
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      next.email = "Please enter a valid email address (e.g. name@example.com).";
    }

    if (!message.trim()) next.message = "Message is required.";
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    // TODO: Connect form to email service (Formspree, Resend, etc.)
    setSubmitted(true);
  };

  const clearError = (field: keyof Errors) => {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  if (submitted) {
    return (
      <div className="border border-ink-700 bg-ink-900 p-8 text-center">
        <h3 className="heading-xl text-2xl tracking-wider">Message Received</h3>
        <p className="mt-3 text-sm text-muted leading-relaxed">
          Thanks for reaching out. We'll get back to you as soon as possible.
          For urgent questions, give us a call.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5"
      aria-label="Contact form"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="firstName"
          label="First Name"
          required
          type="text"
          autoComplete="given-name"
          value={firstName}
          onChange={(v) => {
            setFirstName(v);
            clearError("firstName");
          }}
          error={errors.firstName}
        />
        <Field
          id="lastName"
          label="Last Name"
          required
          type="text"
          autoComplete="family-name"
          value={lastName}
          onChange={(v) => {
            setLastName(v);
            clearError("lastName");
          }}
          error={errors.lastName}
        />
      </div>

      <div>
        <label
          htmlFor="email"
          className="font-display uppercase tracking-widest text-xs text-muted"
        >
          Email <span className="text-accent">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            clearError("email");
          }}
          onBlur={(e) => {
            const trimmed = e.target.value.trim();
            if (trimmed && !EMAIL_REGEX.test(trimmed)) {
              setErrors((prev) => ({
                ...prev,
                email:
                  "Please enter a valid email address (e.g. name@example.com).",
              }));
            }
          }}
          aria-invalid={errors.email ? "true" : "false"}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={`mt-2 w-full bg-ink-900 px-4 py-3 text-white placeholder-muted/60 focus:outline-none transition-colors duration-200 rounded-sm border ${
            errors.email
              ? "border-accent focus:border-accent"
              : "border-ink-700 focus:border-accent"
          }`}
        />
        {errors.email && <ErrorPanel id="email-error" message={errors.email} />}
      </div>

      <div>
        <label
          htmlFor="phone"
          className="font-display uppercase tracking-widest text-xs text-muted"
        >
          Phone
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="mt-2 w-full bg-ink-900 border border-ink-700 px-4 py-3 text-white placeholder-muted/60 focus:border-accent focus:outline-none transition-colors duration-200 rounded-sm"
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="font-display uppercase tracking-widest text-xs text-muted"
        >
          Message <span className="text-accent">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            clearError("message");
          }}
          aria-invalid={errors.message ? "true" : "false"}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`mt-2 w-full bg-ink-900 px-4 py-3 text-white placeholder-muted/60 focus:outline-none transition-colors duration-200 rounded-sm resize-y border ${
            errors.message
              ? "border-accent focus:border-accent"
              : "border-ink-700 focus:border-accent"
          }`}
          placeholder="How can we help?"
        />
        {errors.message && (
          <ErrorPanel id="message-error" message={errors.message} />
        )}
      </div>

      <button type="submit" className="btn-primary w-full sm:w-auto">
        <Send className="h-4 w-4" aria-hidden />
        Send Message
      </button>
    </form>
  );
}

type FieldProps = {
  id: string;
  label: string;
  type: string;
  required?: boolean;
  autoComplete?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
};

function Field({
  id,
  label,
  type,
  required,
  autoComplete,
  value,
  onChange,
  error,
}: FieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="font-display uppercase tracking-widest text-xs text-muted"
      >
        {label} {required && <span className="text-accent">*</span>}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`mt-2 w-full bg-ink-900 px-4 py-3 text-white placeholder-muted/60 focus:outline-none transition-colors duration-200 rounded-sm border ${
          error
            ? "border-accent focus:border-accent"
            : "border-ink-700 focus:border-accent"
        }`}
      />
      {error && <ErrorPanel id={`${id}-error`} message={error} />}
    </div>
  );
}

function ErrorPanel({ id, message }: { id: string; message: string }) {
  return (
    <div
      id={id}
      role="alert"
      className="mt-2 flex items-start gap-2 border border-accent/40 bg-accent/[0.08] px-3 py-2 text-sm text-accent"
    >
      <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" aria-hidden />
      <span>{message}</span>
    </div>
  );
}
