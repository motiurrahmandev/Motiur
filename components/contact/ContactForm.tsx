"use client";

import FormField, { inputClass } from "@/components/ui/form-field";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Check, Send } from "lucide-react";
import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";

const services = ["WordPress Website", "Landing Page", "Website Redesign", "Frontend Development", "Other"] as const;
const budgets = ["Under $100", "$100–$300", "$300–$600", "$600+", "Not sure yet"] as const;

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter at least 2 characters.").max(80, "Name must be under 80 characters."),
  email: z.string().trim().email("Please enter a valid email address."),
  service: z.enum(services, { message: "Please select a service." }),
  budget: z.enum(budgets).optional(),
  message: z
    .string()
    .trim()
    .min(20, "Please provide at least 20 characters.")
    .max(2000, "Message must be under 2000 characters."),
  consent: z.boolean().refine((value) => value, { message: "Please confirm before continuing." }),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

/**
 * Web3Forms access key from `.env.local`. It is designed to be public (it can
 * only send mail to the address it was created for), and Web3Forms' free plan
 * only accepts submissions from the browser — so it's a NEXT_PUBLIC_ var and
 * the request is made client-side.
 */
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

/** The only interactive part of /contact — everything else is server-rendered. */
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", service: undefined, budget: "Not sure yet", message: "", consent: false },
    mode: "onBlur",
  });

  const onSubmit: SubmitHandler<ContactFormValues> = async (values, event) => {
    setSubmitError(null);

    if (!ACCESS_KEY) {
      setSubmitError("The contact form isn't configured yet. Please email me directly instead.");
      if (process.env.NODE_ENV !== "production") {
        console.error("Missing NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY — add it to .env.local and restart the dev server.");
      }
      return;
    }

    // Honeypot: real users never see or fill this field; bots usually do.
    const form = event?.target as HTMLFormElement | undefined;
    const botcheck = (form?.elements.namedItem("botcheck") as HTMLInputElement | null)?.checked ?? false;

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `New inquiry: ${values.service} — ${values.name}`,
          from_name: "Portfolio contact form",
          botcheck,
          name: values.name,
          email: values.email, // Web3Forms uses this as the reply-to address.
          service: values.service,
          budget: values.budget ?? "Not specified",
          message: values.message,
        }),
      });

      const result: { success: boolean; message?: string } = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Something went wrong while sending your message.");
      }

      reset();
      setSent(true);
    } catch (error) {
      setSubmitError(
        error instanceof Error && error.message !== "Failed to fetch"
          ? error.message
          : "Couldn't reach the server. Check your connection and try again.",
      );
    }
  };

  if (sent) {
    return (
      <div role="status" aria-live="polite" className="rounded-xl border border-border p-6 sm:p-8">
        <div className="flex size-11 items-center justify-center rounded-full border border-border">
          <Check size={20} aria-hidden />
        </div>
        <h3 className="mt-5 text-xl font-semibold">Thanks — your message has been sent.</h3>
        <p className="mt-3 text-sm leading-7 text-muted">
          I&apos;ve received your inquiry and will get back to you within 1–2 working days at the email address you
          provided.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition-opacity hover:opacity-80"
        >
          Send another inquiry
          <ArrowRight size={15} aria-hidden />
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Web3Forms spam honeypot — hidden from people and assistive tech. */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="name" label="Your name" required error={errors.name?.message}>
          {(a11y) => <input {...a11y} autoComplete="name" placeholder="John Smith" {...register("name")} className={inputClass} />}
        </FormField>

        <FormField id="email" label="Email address" required error={errors.email?.message}>
          {(a11y) => (
            <input
              {...a11y}
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@example.com"
              {...register("email")}
              className={inputClass}
            />
          )}
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="service" label="What do you need?" required error={errors.service?.message}>
          {(a11y) => (
            <select {...a11y} {...register("service")} className={inputClass}>
              <option value="">Select a service</option>
              {services.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
          )}
        </FormField>

        <FormField id="budget" label="Estimated budget">
          {(a11y) => (
            <select {...a11y} {...register("budget")} className={inputClass}>
              {budgets.map((budget) => (
                <option key={budget} value={budget}>
                  {budget}
                </option>
              ))}
            </select>
          )}
        </FormField>
      </div>

      <FormField id="message" label="Project details" required hint="Min. 20 characters" error={errors.message?.message}>
        {(a11y) => (
          <textarea
            {...a11y}
            rows={6}
            placeholder="Tell me about your goals, what you need, and any important details..."
            {...register("message")}
            className={`${inputClass} min-h-36 resize-y leading-7`}
          />
        )}
      </FormField>

      <div>
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            {...register("consent")}
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-1 size-4 shrink-0 accent-foreground"
          />
          <span className="text-xs leading-6 text-muted">
            I confirm that the information provided is accurate and that I can be contacted about this inquiry.
          </span>
        </label>
        {errors.consent && (
          <p id="consent-error" className="mt-2 text-xs text-red-500">
            {errors.consent.message}
          </p>
        )}
      </div>

      <div className="border-t border-border pt-6">
        {submitError && (
          <p role="alert" className="mb-5 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-500">
            {submitError}
          </p>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-foreground px-6 py-4 text-sm font-semibold text-background transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
        >
          {isSubmitting ? "Please wait..." : "Submit inquiry"}
          <Send size={15} aria-hidden className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1" />
        </button>
        <p className="mt-4 text-xs leading-6 text-muted">Required fields are marked with an asterisk.</p>
      </div>
    </form>
  );
}
