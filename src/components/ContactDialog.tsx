"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Send, X } from "lucide-react";
import { useId, useState, type FormEvent, type ReactNode } from "react";
import { contactLimits, portfolioContactEmail } from "@/lib/contact";
import type { ContactFieldErrors } from "@/lib/contact-validation";

const inputClass = "mt-1 block w-full rounded-xl border border-border bg-background px-3 py-2.5 font-body text-base font-normal text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
const actionClass = "inline-flex w-fit items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/85 disabled:cursor-wait disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

export default function ContactDialog({ children, className }: { children: ReactNode; className: string }) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [message, setMessage] = useState("");
  const formId = useId();

  function fieldProps(field: keyof ContactFieldErrors, hint?: string) {
    const errorId = fieldErrors[field]?.length ? `${formId}-${field}-error` : undefined;
    return {
      name: field,
      "aria-labelledby": `${formId}-${field}-label`,
      "aria-invalid": errorId ? true : undefined,
      "aria-describedby": [hint, errorId].filter(Boolean).join(" ") || undefined,
    };
  }

  function fieldError(field: keyof ContactFieldErrors) {
    const message = fieldErrors[field]?.[0];
    if (!message) return null;
    return <span id={`${formId}-${field}-error`} role="alert" className="mt-1 block text-sm text-red-300">{message}</span>;
  }

  function openDialog() {
    setStatus("idle");
    setError("");
    setFieldErrors({});
    setMessage("");
    setOpen(true);
  }

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status !== "idle") return;
    setStatus("sending");
    setError("");
    setFieldErrors({});
    const form = event.currentTarget;
    const input = Object.fromEntries(new FormData(form));

    try {
      const { validateContact } = await import("@/lib/contact-validation");
      const validated = validateContact(input);
      if (!validated.success) {
        setFieldErrors(validated.fieldErrors);
        const firstInvalid = Object.keys(validated.fieldErrors)[0];
        if (firstInvalid) {
          const control = form.elements.namedItem(firstInvalid);
          if (control instanceof HTMLElement) control.focus();
        } else {
          setError("Check your contact details and message.");
        }
        setStatus("idle");
        return;
      }

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated.data),
      });
      const result = await response.json();
      if (response.ok && result?.ok === true) {
        setStatus("sent");
        return;
      }
      if (result?.fieldErrors) setFieldErrors(result.fieldErrors);
      setError(typeof result?.error === "string" ? result.error : "The message couldn’t be sent. Please try again.");
    } catch {
      setError("The message couldn’t be sent. Please try again.");
    }
    setStatus("idle");
  }

  return (
    <Dialog.Root open={open} onOpenChange={(value) => { if (status !== "sending") setOpen(value); }}>
      <Dialog.Trigger asChild>
        <a
          href={`mailto:${portfolioContactEmail}`}
          className={className}
          onClick={(event) => {
            event.preventDefault();
            openDialog();
          }}
        >
          {children}
        </a>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[10000] bg-black/75 backdrop-blur-sm" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-[10001] max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl border border-primary/25 bg-card p-5 text-foreground shadow-2xl sm:p-7">
          <Dialog.Title className="pr-10 font-display text-2xl font-bold">{status === "sent" ? "Message sent" : "Email Rohit"}</Dialog.Title>
          <Dialog.Description className="mt-2 pr-6 text-sm leading-relaxed text-foreground/75">
            {status === "sent"
              ? "Rohit can reply directly to the email address you provided."
              : "Tell Rohit what you’re working on. He’ll reply to the email address you enter."}
          </Dialog.Description>
          <Dialog.Close aria-label="Close" disabled={status === "sending"} className="absolute right-4 top-4 grid size-9 place-items-center rounded-full text-foreground/80 hover:bg-muted disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
            <X size={19} aria-hidden="true" />
          </Dialog.Close>

          {status === "sent" ? (
            <Dialog.Close className={`mt-5 ${actionClass}`}>Done</Dialog.Close>
          ) : (
            <form
              className="mt-5 grid gap-3 text-sm font-medium"
              onSubmit={send}
              onChange={(event) => {
                const control = event.target;
                if (control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement) {
                  const field = control.name as keyof ContactFieldErrors;
                  setFieldErrors((errors) => errors[field] ? { ...errors, [field]: undefined } : errors);
                }
              }}
              aria-busy={status === "sending"}
              noValidate
            >
              <label>
                <span id={`${formId}-name-label`}>Name</span>
                <input {...fieldProps("name")} className={inputClass} autoComplete="name" maxLength={contactLimits.name} required />
                {fieldError("name")}
              </label>
              <label>
                <span id={`${formId}-email-label`}>Email</span>
                <input {...fieldProps("email")} className={inputClass} type="email" autoComplete="email" maxLength={contactLimits.email} required />
                {fieldError("email")}
              </label>
              <label>
                <span id={`${formId}-phone-label`}>Phone (optional)</span>
                <input {...fieldProps("phone", `${formId}-phone-hint`)} className={inputClass} type="tel" autoComplete="tel" maxLength={contactLimits.phone} placeholder="98765 43210" />
                <span id={`${formId}-phone-hint`} className="mt-1 block text-xs text-foreground/70">Use a local Indian number or an international format.</span>
                {fieldError("phone")}
              </label>
              <label>
                <span className="flex items-baseline justify-between gap-2">
                  <span id={`${formId}-message-label`}>Message</span>
                  <span aria-hidden="true" className="text-xs tabular-nums text-foreground/70">
                    {message.length.toLocaleString("en")} / {contactLimits.messageMax.toLocaleString("en")}
                  </span>
                </span>
                <textarea
                  {...fieldProps("message", `${formId}-message-hint`)}
                  className={`${inputClass} resize-y`}
                  rows={4}
                  minLength={contactLimits.messageMin}
                  maxLength={contactLimits.messageMax}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  required
                />
                <span id={`${formId}-message-hint`} className="mt-1 block text-xs text-foreground/70">
                  {contactLimits.messageMin}–{contactLimits.messageMax.toLocaleString("en")} characters
                </span>
                {fieldError("message")}
              </label>
              <div hidden><input name="website" tabIndex={-1} autoComplete="off" /></div>
              {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
              <button type="submit" disabled={status === "sending"} className={`mt-1 ${actionClass}`}>
                <Send size={16} aria-hidden="true" />
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
            </form>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
