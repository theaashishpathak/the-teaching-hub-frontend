"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Info, Send } from "lucide-react";
import { academicClassDetails } from "@/data/programmes";
import { Button } from "@/components/ui/button";

type FormValues = {
  studentName: string;
  parentContact: string;
  classSlug: string;
  subjectsInterest: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

export function EnquiryForm({ initialClassSlug = "" }: { initialClassSlug?: string }) {
  const [values, setValues] = useState<FormValues>({
    studentName: "",
    parentContact: "",
    classSlug: initialClassSlug,
    subjectsInterest: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(next: FormValues): FormErrors {
    const nextErrors: FormErrors = {};
    if (next.studentName.trim().length < 2) {
      nextErrors.studentName = "Please enter the student's name.";
    }
    if (next.parentContact.trim().length < 7) {
      nextErrors.parentContact = "Please enter a valid parent phone or email contact.";
    }
    if (!next.classSlug) {
      nextErrors.classSlug = "Please select a class from Class 1 to Class 12.";
    }
    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  }

  if (submitted) {
    const selectedLabel =
      academicClassDetails.find((c) => c.slug === values.classSlug)?.label ?? "Selected class";
    return (
      <div className="border-t-2 border-[var(--accent)] bg-[var(--surface)] p-7 sm:p-9 space-y-4 rounded-[var(--radius-sm)]">
        <div className="flex items-center gap-2.5 text-[var(--accent)]">
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          <h3 className="font-display text-2xl font-semibold text-[var(--ink)]">
            Enquiry details validated
          </h3>
        </div>
        <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-muted)]">
          Thank you. Your enquiry for <strong>{values.studentName}</strong> ({selectedLabel}) has
          passed validation. Once The Teaching Hub confirms its live enquiry destination,
          submissions will route directly to the institute.
        </p>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setSubmitted(false);
            setValues({
              studentName: "",
              parentContact: "",
              classSlug: "",
              subjectsInterest: "",
              message: "",
            });
          }}
        >
          Send another enquiry
        </Button>
      </div>
    );
  }

  const inputBase =
    "w-full bg-transparent border-b border-[var(--border-strong)]/40 py-2.5 text-sm sm:text-base text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--accent)] focus:outline-none transition-colors";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-1">
          <label htmlFor="tth-student-name" className="block text-xs font-semibold text-[var(--ink)]">
            Student Name
          </label>
          <input
            id="tth-student-name"
            type="text"
            value={values.studentName}
            onChange={(e) => setValues((p) => ({ ...p, studentName: e.target.value }))}
            aria-invalid={Boolean(errors.studentName)}
            aria-describedby={errors.studentName ? "err-student-name" : undefined}
            placeholder="Full name of student"
            className={inputBase}
          />
          {errors.studentName ? (
            <p id="err-student-name" className="text-xs text-red-700 pt-1">
              {errors.studentName}
            </p>
          ) : null}
        </div>

        <div className="space-y-1">
          <label htmlFor="tth-parent-contact" className="block text-xs font-semibold text-[var(--ink)]">
            Parent Phone or Email
          </label>
          <input
            id="tth-parent-contact"
            type="text"
            value={values.parentContact}
            onChange={(e) => setValues((p) => ({ ...p, parentContact: e.target.value }))}
            aria-invalid={Boolean(errors.parentContact)}
            aria-describedby={errors.parentContact ? "err-parent-contact" : undefined}
            placeholder="Phone number or email address"
            className={inputBase}
          />
          {errors.parentContact ? (
            <p id="err-parent-contact" className="text-xs text-red-700 pt-1">
              {errors.parentContact}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-1">
          <label htmlFor="tth-class" className="block text-xs font-semibold text-[var(--ink)]">
            Class (1 to 12)
          </label>
          <select
            id="tth-class"
            value={values.classSlug}
            onChange={(e) => setValues((p) => ({ ...p, classSlug: e.target.value }))}
            aria-invalid={Boolean(errors.classSlug)}
            aria-describedby={errors.classSlug ? "err-class" : undefined}
            className={inputBase}
          >
            <option value="" className="bg-[var(--bg)] text-[var(--ink)]">
              Select class level
            </option>
            {academicClassDetails.map((cls) => (
              <option
                key={cls.slug}
                value={cls.slug}
                className="bg-[var(--bg)] text-[var(--ink)]"
              >
                {cls.label} ({cls.stageTitle})
              </option>
            ))}
          </select>
          {errors.classSlug ? (
            <p id="err-class" className="text-xs text-red-700 pt-1">
              {errors.classSlug}
            </p>
          ) : null}
        </div>

        <div className="space-y-1">
          <label htmlFor="tth-subjects" className="block text-xs font-semibold text-[var(--ink)]">
            Subject Interests (optional)
          </label>
          <input
            id="tth-subjects"
            type="text"
            value={values.subjectsInterest}
            onChange={(e) => setValues((p) => ({ ...p, subjectsInterest: e.target.value }))}
            placeholder="e.g., Mathematics, Science, English"
            className={inputBase}
          />
        </div>
      </div>

      <div className="space-y-1">
        <label htmlFor="tth-message" className="block text-xs font-semibold text-[var(--ink)]">
          Message or Questions (optional)
        </label>
        <textarea
          id="tth-message"
          rows={3}
          value={values.message}
          onChange={(e) => setValues((p) => ({ ...p, message: e.target.value }))}
          placeholder="Ask about subject availability, batch schedules, or admission steps"
          className={inputBase}
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          rightIcon={<Send className="h-4 w-4" aria-hidden="true" />}
        >
          Submit Class Enquiry
        </Button>
        <p className="inline-flex items-center gap-2 text-xs text-[var(--ink-muted)]">
          <Info className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
          Frontend prototype: live delivery connects once contact endpoints are verified.
        </p>
      </div>
    </form>
  );
}
