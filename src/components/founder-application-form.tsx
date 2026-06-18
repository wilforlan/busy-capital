"use client";

import { useState, type FormEvent } from "react";
import {
  validateFounderApplication,
  type FormFieldErrors,
  type FounderApplication,
} from "@/lib/forms";

const initialFormState: FounderApplication = {
  fullName: "",
  email: "",
  companyName: "",
  region: "west-africa",
  sector: "healthcare",
  pitch: "",
};

export const FounderApplicationForm = () => {
  const [form, setForm] = useState<FounderApplication>(initialFormState);
  const [errors, setErrors] = useState<FormFieldErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateFounderApplication(form);

    if (!result.success) {
      setErrors(result.errors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);
    setForm(initialFormState);
  };

  const updateField = <K extends keyof FounderApplication>(
    field: K,
    value: FounderApplication[K]
  ) => {
    setForm((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[field];
        return next;
      });
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-brand-200 bg-brand-50 p-8 text-center"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-600 text-white">
          <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="mt-4 text-lg font-semibold text-neutral-900">
          Application received
        </h3>
        <p className="mt-2 text-sm text-neutral-600">
          We review every application personally. Expect to hear from us within
          two weeks.
        </p>
        <button
          type="button"
          className="btn-secondary mt-6"
          onClick={() => setSubmitted(false)}
        >
          Submit another application
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="label-field">
            Full Name
          </label>
          <input
            id="fullName"
            type="text"
            className="input-field"
            value={form.fullName}
            onChange={(event) => updateField("fullName", event.target.value)}
            autoComplete="name"
          />
          {errors.fullName && (
            <p className="error-text">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="founderEmail" className="label-field">
            Email
          </label>
          <input
            id="founderEmail"
            type="email"
            className="input-field"
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
            autoComplete="email"
          />
          {errors.email && <p className="error-text">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="companyName" className="label-field">
          Company Name
        </label>
        <input
          id="companyName"
          type="text"
          className="input-field"
          value={form.companyName}
          onChange={(event) => updateField("companyName", event.target.value)}
          autoComplete="organization"
        />
        {errors.companyName && (
          <p className="error-text">{errors.companyName}</p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="region" className="label-field">
            Region
          </label>
          <select
            id="region"
            className="input-field"
            value={form.region}
            onChange={(event) =>
              updateField(
                "region",
                event.target.value as FounderApplication["region"]
              )
            }
          >
            <option value="middle-east-africa">Middle-East Africa</option>
            <option value="west-africa">West Africa</option>
            <option value="other">Other</option>
          </select>
          {errors.region && <p className="error-text">{errors.region}</p>}
        </div>

        <div>
          <label htmlFor="sector" className="label-field">
            Sector
          </label>
          <select
            id="sector"
            className="input-field"
            value={form.sector}
            onChange={(event) =>
              updateField(
                "sector",
                event.target.value as FounderApplication["sector"]
              )
            }
          >
            <option value="healthcare">Healthcare</option>
            <option value="greentech">Greentech</option>
            <option value="mobility-logistics">Mobility & Logistics</option>
            <option value="housing">Housing</option>
            <option value="other">Other</option>
          </select>
          {errors.sector && <p className="error-text">{errors.sector}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="pitch" className="label-field">
          What are you building?
        </label>
        <textarea
          id="pitch"
          rows={5}
          className="input-field resize-none"
          value={form.pitch}
          onChange={(event) => updateField("pitch", event.target.value)}
          placeholder="Tell us about your product, traction, and why you're the right team to build it."
        />
        {errors.pitch && <p className="error-text">{errors.pitch}</p>}
      </div>

      <button type="submit" className="btn-primary w-full sm:w-auto">
        Submit Application
      </button>
    </form>
  );
};
