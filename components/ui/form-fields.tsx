import { createContext, useContext, type ReactNode } from "react";
import { cx } from "@/lib/cx";

const control =
  "block w-full rounded-xl border border-border-strong/70 bg-surface px-4 py-3 text-base text-fg placeholder:text-muted/80 transition-colors hover:border-border-strong focus:border-primary focus:outline-2 focus:outline-offset-0 focus:outline-primary/30 aria-[invalid=true]:border-danger";

/**
 * More than one form can be on a page (the contact page keeps both tab panels
 * in the DOM), so each form sets a prefix that keeps element ids unique. The
 * field `name` stays unprefixed, which is what the API reads.
 */
export const FieldPrefix = createContext("");
function useDomId(id: string) {
  const prefix = useContext(FieldPrefix);
  return prefix ? `${prefix}-${id}` : id;
}

type Base = { id: string; label: string; error?: string; hint?: ReactNode; required?: boolean; className?: string };

function Wrapper({ id: name, label, error, hint, required, className, children }: Base & { children: ReactNode }) {
  const id = useDomId(name);
  return (
    <div className={cx("grid gap-1.5", className)}>
      <label htmlFor={id} className="text-[0.9375rem] font-semibold">
        {label}
        {required ? (
          <span className="text-danger" aria-hidden="true">
            {" "}
            *
          </span>
        ) : (
          <span className="font-normal text-muted"> (optional)</span>
        )}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="text-sm text-muted">
          {hint}
        </p>
      ) : null}
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm font-medium text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function describedBy(id: string, error?: string, hint?: ReactNode) {
  return [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(" ") || undefined;
}

export function TextField({
  type = "text",
  autoComplete,
  inputMode,
  maxLength,
  ...p
}: Base & {
  type?: string;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  maxLength?: number;
}) {
  const domId = useDomId(p.id);
  return (
    <Wrapper {...p}>
      <input
        id={domId}
        name={p.id}
        type={type}
        required={p.required}
        autoComplete={autoComplete}
        inputMode={inputMode}
        maxLength={maxLength}
        aria-invalid={p.error ? true : undefined}
        aria-describedby={describedBy(domId, p.error, p.hint)}
        className={control}
      />
    </Wrapper>
  );
}

export function SelectField({
  options,
  placeholder = "Choose one",
  ...p
}: Base & { options: readonly string[]; placeholder?: string }) {
  const domId = useDomId(p.id);
  return (
    <Wrapper {...p}>
      <select
        id={domId}
        name={p.id}
        required={p.required}
        defaultValue=""
        aria-invalid={p.error ? true : undefined}
        aria-describedby={describedBy(domId, p.error, p.hint)}
        className={cx(
          control,
          "appearance-none bg-[length:1.1rem] bg-[position:right_1rem_center] bg-no-repeat pe-10 rtl:bg-[position:left_1rem_center]",
        )}
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%238a877e' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
        }}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </Wrapper>
  );
}

export function TextAreaField({ rows = 4, maxLength, ...p }: Base & { rows?: number; maxLength?: number }) {
  const domId = useDomId(p.id);
  return (
    <Wrapper {...p}>
      <textarea
        id={domId}
        name={p.id}
        rows={rows}
        required={p.required}
        maxLength={maxLength}
        aria-invalid={p.error ? true : undefined}
        aria-describedby={describedBy(domId, p.error, p.hint)}
        className={cx(control, "min-h-28 resize-y")}
      />
    </Wrapper>
  );
}

/** Honeypot: hidden from people and assistive tech, tempting to bots. */
export function Honeypot({ name }: { name: string }) {
  const id = useDomId(`hp-${name}`);
  return (
    <div aria-hidden="true" className="absolute -start-[10000px] top-auto h-px w-px overflow-hidden">
      <label htmlFor={id}>Leave this field empty</label>
      <input id={id} name={name} type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
    </div>
  );
}
