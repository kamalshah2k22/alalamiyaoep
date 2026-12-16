"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { CircleCheck, CircleAlert, LoaderCircle } from "lucide-react";
import { HONEYPOT_FIELD } from "@/lib/contact-constants";
import { Button } from "@/components/ui/button";
import { FieldPrefix, Honeypot, SelectField, TextAreaField, TextField } from "@/components/ui/form-fields";
import type { FormOptions } from "./contact-forms";

type State = { status: "idle" | "submitting" | "success" | "error"; message?: string; errors: Record<string, string> };

function useContactSubmit(kind: "employer" | "job-seeker") {
  const [state, setState] = useState<State>({ status: "idle", errors: {} });
  const statusRef = useRef<HTMLDivElement>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState({ status: "submitting", errors: {} });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, kind }),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string; errors?: Record<string, string> };
      if (res.ok) {
        form.reset();
        setState({ status: "success", errors: {} });
        requestAnimationFrame(() => statusRef.current?.focus());
        return;
      }
      const errors = body.errors ?? {};
      setState({ status: "error", message: body.error ?? "Something went wrong. Please try again.", errors });
      const first = Object.keys(errors)[0];
      requestAnimationFrame(() =>
        first ? form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus() : statusRef.current?.focus(),
      );
    } catch {
      setState({
        status: "error",
        message: "We could not reach the server. Please check your connection, or call or WhatsApp us.",
        errors: {},
      });
      requestAnimationFrame(() => statusRef.current?.focus());
    }
  }

  return { state, onSubmit, statusRef, reset: () => setState({ status: "idle", errors: {} }) };
}

function Status({
  state,
  statusRef,
  success,
  onAgain,
}: {
  state: State;
  statusRef: React.RefObject<HTMLDivElement | null>;
  success: ReactNode;
  onAgain: () => void;
}) {
  return (
    <div ref={statusRef} tabIndex={-1} aria-live="polite" className="focus:outline-none">
      {state.status === "success" ? (
        <div className="rounded-2xl border border-primary/30 bg-primary-soft p-6">
          <p className="flex items-center gap-2 font-display text-lg font-semibold text-primary">
            <CircleCheck className="size-6" aria-hidden="true" />
            Thank you. Your message has been sent.
          </p>
          <div className="mt-2 text-fg">{success}</div>
          <button
            type="button"
            onClick={onAgain}
            className="mt-4 min-h-11 font-semibold text-primary underline underline-offset-4"
          >
            Send another message
          </button>
        </div>
      ) : null}
      {state.status === "error" && state.message ? (
        <p className="mb-6 flex gap-2 rounded-xl border border-danger/30 bg-danger-soft p-4 font-medium text-danger">
          <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          {state.message}
        </p>
      ) : null}
    </div>
  );
}

function Submit({ busy, label }: { busy: boolean; label: string }) {
  return (
    <Button type="submit" size="lg" disabled={busy} className="w-full sm:w-auto">
      {busy ? <LoaderCircle className="size-5 animate-spin" aria-hidden="true" /> : null}
      {busy ? "Sending" : label}
    </Button>
  );
}

export function EmployerForm({ options }: { options: FormOptions }) {
  const { state, onSubmit, statusRef, reset } = useContactSubmit("employer");
  const e = state.errors;
  return (
    <>
      <Status
        state={state}
        statusRef={statusRef}
        onAgain={reset}
        success="We will review your requirement and reply by email or phone."
      />
      {state.status !== "success" ? (
        <FieldPrefix value="employer">
          <form
            onSubmit={onSubmit}
            noValidate={false}
            className="relative grid gap-5 sm:grid-cols-2"
            aria-describedby="employer-note"
          >
            <Honeypot name={HONEYPOT_FIELD} />
            <TextField
              id="company"
              label="Company name"
              required
              autoComplete="organization"
              maxLength={120}
              error={e.company}
            />
            <TextField
              id="contactName"
              label="Contact person"
              required
              autoComplete="name"
              maxLength={80}
              error={e.contactName}
            />
            <TextField
              id="email"
              label="Email"
              type="email"
              required
              autoComplete="email"
              maxLength={120}
              error={e.email}
            />
            <TextField
              id="phone"
              label="Phone or WhatsApp"
              type="tel"
              required
              autoComplete="tel"
              inputMode="tel"
              maxLength={25}
              error={e.phone}
            />
            <SelectField id="country" label="Country of work" required options={options.countries} error={e.country} />
            <SelectField id="timeline" label="Start timeline" required options={options.timelines} error={e.timeline} />
            <TextAreaField
              id="trades"
              label="Trades and headcount"
              required
              rows={3}
              maxLength={600}
              hint="For example: 20 masons, 10 steel fixers, 2 crane operators"
              error={e.trades}
              className="sm:col-span-2"
            />
            <TextAreaField
              id="message"
              label="Anything else we should know"
              rows={4}
              maxLength={2000}
              error={e.message}
              className="sm:col-span-2"
            />
            <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p id="employer-note" className="text-sm text-muted">
                Fields marked * are required.
              </p>
              <Submit busy={state.status === "submitting"} label="Send requirement" />
            </div>
          </form>
        </FieldPrefix>
      ) : null}
    </>
  );
}

export function SeekerForm({ options }: { options: FormOptions }) {
  const { state, onSubmit, statusRef, reset } = useContactSubmit("job-seeker");
  const e = state.errors;
  return (
    <>
      <Status
        state={state}
        statusRef={statusRef}
        onAgain={reset}
        success="We have your details. We will contact you if a suitable requirement opens."
      />
      {state.status !== "success" ? (
        <FieldPrefix value="seeker">
          <form onSubmit={onSubmit} className="relative grid gap-5 sm:grid-cols-2" aria-describedby="seeker-note">
            <Honeypot name={HONEYPOT_FIELD} />
            <p id="seeker-note" className="rounded-xl border border-border bg-surface-alt p-4 text-sm sm:col-span-2">
              {options.privacyNote}
            </p>
            <TextField id="name" label="Full name" required autoComplete="name" maxLength={80} error={e.name} />
            <TextField
              id="phone"
              label="Phone or WhatsApp"
              type="tel"
              required
              autoComplete="tel"
              inputMode="tel"
              maxLength={25}
              error={e.phone}
            />
            <SelectField id="trade" label="Your trade" required options={options.trades} error={e.trade} />
            <SelectField
              id="experience"
              label="Years of experience"
              required
              options={options.experience}
              error={e.experience}
            />
            <SelectField
              id="country"
              label="Preferred country"
              required
              options={options.countries}
              error={e.country}
            />
            <TextField id="email" label="Email" type="email" autoComplete="email" maxLength={120} error={e.email} />
            <TextAreaField
              id="message"
              label="Message"
              rows={4}
              maxLength={1500}
              hint="Tell us about your experience in a few lines."
              error={e.message}
              className="sm:col-span-2"
            />
            <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted">Fields marked * are required.</p>
              <Submit busy={state.status === "submitting"} label="Register interest" />
            </div>
          </form>
        </FieldPrefix>
      ) : null}
    </>
  );
}
