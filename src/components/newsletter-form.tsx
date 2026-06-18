"use client";

import { useState, type FormEvent } from "react";
import {
  validateNewsletterSignup,
  type FormFieldErrors,
  type NewsletterSignup,
} from "@/lib/forms";

const initialState: NewsletterSignup = {
  email: "",
  audience: "founder",
};

export const NewsletterForm = () => {
  const [form, setForm] = useState<NewsletterSignup>(initialState);
  const [errors, setErrors] = useState<FormFieldErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateNewsletterSignup(form);

    if (!result.success) {
      setErrors(result.errors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);
    setForm(initialState);
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-brand-200 bg-brand-50 p-6 text-center"
      >
        <p className="font-semibold text-neutral-900">
          You&apos;re on the list
        </p>
        <p className="mt-1 text-sm text-neutral-600">
          We&apos;ll send fund updates, founder resources, and event invites to
          your inbox.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <fieldset>
        <legend className="label-field">I am a...</legend>
        <div className="flex flex-wrap gap-3">
          {(
            [
              { value: "founder", label: "Founder" },
              { value: "investor", label: "Investor / LP" },
              { value: "partner", label: "Partner" },
            ] as const
          ).map((option) => (
            <label
              key={option.value}
              className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                form.audience === option.value
                  ? "border-brand-600 bg-brand-600 text-white"
                  : "border-neutral-200 bg-white text-neutral-700 hover:border-brand-300"
              }`}
            >
              <input
                type="radio"
                name="audience"
                value={option.value}
                checked={form.audience === option.value}
                onChange={() => {
                  setForm((current) => ({
                    ...current,
                    audience: option.value,
                  }));
                }}
                className="sr-only"
              />
              {option.label}
            </label>
          ))}
        </div>
        {errors.audience && <p className="error-text">{errors.audience}</p>}
      </fieldset>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <label htmlFor="newsletterEmail" className="sr-only">
            Email
          </label>
          <input
            id="newsletterEmail"
            type="email"
            className="input-field"
            placeholder="you@company.com"
            value={form.email}
            onChange={(event) => {
              setForm((current) => ({
                ...current,
                email: event.target.value,
              }));
              if (errors.email) {
                setErrors((current) => {
                  const next = { ...current };
                  delete next.email;
                  return next;
                });
              }
            }}
            autoComplete="email"
          />
          {errors.email && <p className="error-text">{errors.email}</p>}
        </div>
        <button type="submit" className="btn-primary shrink-0">
          Subscribe
        </button>
      </div>
    </form>
  );
};
