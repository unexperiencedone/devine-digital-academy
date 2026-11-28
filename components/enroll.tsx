"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ArrowRight, Lock, X } from "lucide-react";
import { ENROLL_LINK, PRICE } from "@/lib/content";

type EnrollContextValue = { open: () => void };

const EnrollContext = createContext<EnrollContextValue | null>(null);

function useEnroll() {
  const ctx = useContext(EnrollContext);
  if (!ctx) throw new Error("useEnroll must be used inside <EnrollProvider>");
  return ctx;
}

type Fields = { name: string; phone: string; email: string };
type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { name: "", phone: "", email: "" };

/** Strips formatting and a leading +91 / 0 so people can paste numbers as they write them. */
function normalisePhone(raw: string) {
  let digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return digits;
}

function validate(fields: Fields): Errors {
  const errors: Errors = {};
  if (!fields.name.trim()) errors.name = "Please enter your full name";

  const phone = normalisePhone(fields.phone);
  if (!phone) errors.phone = "Please enter your WhatsApp number";
  else if (!/^\d{10}$/.test(phone)) errors.phone = "Enter a valid 10-digit mobile number";

  const email = fields.email.trim();
  if (!email) errors.email = "Please enter your email address";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter a valid email address";

  return errors;
}

function trackInitiateCheckout() {
  const w = window as unknown as { fbq?: (event: string, action: string) => void };
  w.fbq?.("track", "InitiateCheckout");
}

export function EnrollProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const formId = useId();

  const open = useCallback(() => {
    setErrors({});
    dialogRef.current?.showModal();
  }, []);

  // Close with a short slide-out; reduced motion (or no animation support) closes at once.
  const close = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog?.open || dialog.hasAttribute("data-closing")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return dialog.close();
    dialog.setAttribute("data-closing", "");
    const done = () => {
      dialog.removeAttribute("data-closing");
      dialog.close();
    };
    const timer = window.setTimeout(done, 260);
    dialog.addEventListener(
      "animationend",
      (e) => {
        if (e.target !== dialog) return;
        window.clearTimeout(timer);
        done();
      },
      { once: true },
    );
  }, []);

  // When someone comes back from the payment page via the back button, the page
  // may be restored from the bfcache with the dialog still in its "submitting" state.
  useEffect(() => {
    const onPageShow = (e: PageTransitionEvent) => {
      if (!e.persisted) return;
      setSubmitting(false);
      setFields(EMPTY);
      dialogRef.current?.close();
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.name as keyof Fields;
    setFields((prev) => ({ ...prev, [name]: e.target.value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(fields);
    if (Object.values(found).some(Boolean)) {
      setErrors(found);
      const first = (Object.keys(found) as (keyof Fields)[]).find((k) => found[k]);
      if (first) e.currentTarget.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setSubmitting(true);
    const lead = {
      name: fields.name.trim(),
      phone: normalisePhone(fields.phone),
      email: fields.email.trim(),
    };

    // Log the lead, but never let a slow or failing webhook block checkout.
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
        keepalive: true,
        signal: AbortSignal.timeout(4000),
      });
    } catch {
      // Ignored on purpose: payment matters more than the lead log.
    }

    trackInitiateCheckout();

    const url = new URL(ENROLL_LINK);
    url.searchParams.set("prefill[name]", lead.name);
    url.searchParams.set("prefill[email]", lead.email);
    url.searchParams.set("prefill[contact]", lead.phone);
    window.location.assign(url.toString());
  };

  const field = (
    name: keyof Fields,
    label: string,
    props: React.InputHTMLAttributes<HTMLInputElement>,
    prefix?: string,
  ) => {
    const id = `${formId}-${name}`;
    const errorId = `${id}-error`;
    const error = errors[name];
    return (
      <div className="grid gap-2">
        <label htmlFor={id} className="text-sm font-semibold text-ink">
          {label}
        </label>
        <div
          className={`flex items-center rounded-xl border bg-bg transition-colors focus-within:border-accent ${
            error ? "border-danger" : "border-line"
          }`}
        >
          {prefix && (
            <span className="pl-4 pr-1 text-base text-ink-2" aria-hidden="true">
              {prefix}
            </span>
          )}
          <input
            id={id}
            name={name}
            value={fields[name]}
            onChange={onChange}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            className={`h-12 w-full min-w-0 rounded-xl bg-transparent text-base text-ink outline-none placeholder:text-ink-2/70 ${
              prefix ? "pl-1 pr-4" : "px-4"
            }`}
            {...props}
          />
        </div>
        {error && (
          <p id={errorId} className="text-sm font-medium text-danger">
            {error}
          </p>
        )}
      </div>
    );
  };

  return (
    <EnrollContext.Provider value={{ open }}>
      {children}

      <dialog
        ref={dialogRef}
        className="enroll-dialog soft-shadow"
        aria-labelledby={`${formId}-title`}
        onClick={(e) => {
          // A click that lands on the dialog element itself is a click on the backdrop.
          if (e.target === e.currentTarget && !submitting) close();
        }}
        onCancel={(e) => {
          // Escape: run the animated close instead of the browser's instant one.
          e.preventDefault();
          if (!submitting) close();
        }}
      >
        <div className="p-6 sm:p-8">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <h2 id={`${formId}-title`} className="font-display text-2xl font-semibold tracking-tight">
                Enroll for {PRICE}
              </h2>
              <p className="mt-1 text-sm text-ink-2">
                Your details are filled into the payment page for you.
              </p>
            </div>
            <button
              type="button"
              onClick={close}
              disabled={submitting}
              className="-mr-2 -mt-1 grid size-10 shrink-0 place-items-center rounded-full text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink disabled:opacity-40"
              aria-label="Close"
            >
              <X size={20} strokeWidth={2} />
            </button>
          </div>

          <form noValidate onSubmit={onSubmit} className="grid gap-5">
            {field("name", "Full name", {
              type: "text",
              autoComplete: "name",
              placeholder: "Rahul Sharma",
              required: true,
            })}
            {field(
              "phone",
              "WhatsApp number",
              {
                type: "tel",
                inputMode: "numeric",
                autoComplete: "tel-national",
                placeholder: "98765 43210",
                required: true,
              },
              "+91",
            )}
            {field("email", "Email address", {
              type: "email",
              autoComplete: "email",
              placeholder: "rahul@gmail.com",
              required: true,
            })}

            <button
              type="submit"
              disabled={submitting}
              className="btn btn-primary mt-1 h-13 w-full text-base disabled:cursor-wait disabled:opacity-70"
            >
              {submitting ? (
                "Opening secure payment..."
              ) : (
                <>
                  Continue to payment <ArrowRight size={18} strokeWidth={2} />
                </>
              )}
            </button>

            <p className="flex items-center justify-center gap-1.5 text-xs text-ink-2">
              <Lock size={12} strokeWidth={2} aria-hidden="true" />
              Payment is handled securely by Razorpay
            </p>
          </form>
        </div>
      </dialog>
    </EnrollContext.Provider>
  );
}

type EnrollButtonProps = {
  className?: string;
  children?: ReactNode;
  size?: "sm" | "md" | "lg";
};

const SIZES = {
  sm: "h-10 px-5 text-sm",
  md: "h-12 px-7 text-base",
  lg: "h-14 px-8 text-[17px]",
};

/** The one primary CTA on the page. Same label everywhere. */
export function EnrollButton({ className = "", children, size = "md" }: EnrollButtonProps) {
  const { open } = useEnroll();
  return (
    <button type="button" onClick={open} className={`btn btn-primary ${SIZES[size]} ${className}`}>
      {children ?? (
        <>
          Enroll for {PRICE} <ArrowRight size={size === "sm" ? 16 : 18} strokeWidth={2} aria-hidden="true" />
        </>
      )}
    </button>
  );
}
