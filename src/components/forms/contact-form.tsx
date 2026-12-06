"use client";

import { useActionState } from "react";
import Link from "next/link";
import { submitContact } from "@/lib/contact/action";
import type { ContactState } from "@/lib/contact/schema";
import { SERVICES } from "@/data/services";
import { ContactSuccess } from "./contact-success";
import { Field } from "./field";
import { Honeypot } from "./honeypot";
import { SubmitButton } from "./submit-button";

export function ContactForm() {
  const [state, action] = useActionState<ContactState, FormData>(submitContact, {
    status: "idle",
  });

  if (state.status === "sent") return <ContactSuccess />;

  return (
    <form action={action} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="name" label="Name" errors={state.errors?.name}>
          <input id="name" name="name" required className="field mt-2" />
        </Field>

        <Field name="email" label="Email" errors={state.errors?.email}>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="field mt-2"
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="phone" label="Phone" optional>
          <input id="phone" name="phone" type="tel" className="field mt-2" />
        </Field>

        <Field name="company" label="Organization" optional>
          <input id="company" name="company" className="field mt-2" />
        </Field>
      </div>

      <Field name="service" label="Service">
        <select id="service" name="service" className="field mt-2" defaultValue="">
          <option value="">Select a service</option>
          {SERVICES.map((service) => (
            <option key={service.id} value={service.title}>
              {service.title}
            </option>
          ))}
          <option value="Not sure yet">Not sure yet</option>
        </select>
      </Field>

      <Field
        name="message"
        label="Project Details"
        errors={state.errors?.message}
      >
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          data-lenis-prevent
          className="field mt-2 resize-y"
          placeholder="Tell us about your project, goals, and any timeline you're working to."
        />
      </Field>

      <Honeypot />

      {state.status === "error" && state.message && (
        <p className="border-l-2 border-signal pl-3 text-sm text-signal">
          {state.message}
        </p>
      )}

      <p className="text-xs text-graphite">
        We use the details you submit to respond to your inquiry. Read our{" "}
        <Link href="/privacy" className="link">
          Privacy Policy
        </Link>{" "}
        and{" "}
        <Link href="/terms" className="link">
          Terms of Service
        </Link>
        .
      </p>

      <SubmitButton label="Start a Project" />
    </form>
  );
}
