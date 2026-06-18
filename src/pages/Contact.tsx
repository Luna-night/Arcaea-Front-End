import { useMemo, useState } from "react";
import { Copy, Mail, Send } from "lucide-react";
import { useTranslation } from "react-i18next";

import ActionButton from "@/components/ActionButton";
import { cn } from "@/lib/utils";

type FormState = {
  name: string;
  email: string;
  message: string;
};

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export default function Contact() {
  const { t } = useTranslation();
  const email = t("contact.cards.email.value");

  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [touched, setTouched] = useState<Record<keyof FormState, boolean>>({
    name: false,
    email: false,
    message: false,
  });

  const errors = useMemo(() => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = t("contact.form.validation.required");
    if (!form.email.trim()) next.email = t("contact.form.validation.required");
    else if (!isEmail(form.email)) next.email = t("contact.form.validation.email");
    if (!form.message.trim()) next.message = t("contact.form.validation.required");
    return next;
  }, [form, t]);

  const canSend = Object.keys(errors).length === 0;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      const input = document.createElement("input");
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    }
  };

  const openMail = () => {
    const subject = encodeURIComponent("Atlas — Contact");
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`.trim()
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  const field = (key: keyof FormState) => {
    const show = touched[key] && errors[key];
    return { show, msg: show ? errors[key] : undefined };
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
      <header className="max-w-2xl">
        <h1 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
          {t("contact.title")}
        </h1>
        <p className="mt-4 text-base text-mist md:text-lg">{t("contact.subtitle")}</p>
      </header>

      <div className="mt-10 grid gap-4 md:grid-cols-12">
        <section className="md:col-span-5 space-y-4">
          <div className="rounded-[26px] bg-bone p-6 ring-1 ring-ink/10 shadow-stroke">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-medium tracking-wider text-mist uppercase">
                  {t("contact.cards.email.title")}
                </div>
                <div className="mt-3 font-display text-xl font-semibold tracking-tight">{email}</div>
                <div className="mt-2 text-sm text-mist">{t("contact.cards.email.hint")}</div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void copyEmail()}
                  className={cn(
                    "inline-flex h-10 w-10 items-center justify-center rounded-full",
                    "ring-1 ring-ink/15 hover:bg-ink/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-acid"
                  )}
                  aria-label={copied ? t("actions.copied") : t("actions.copy")}
                >
                  <Copy className="h-4 w-4" />
                </button>
                <a
                  href={`mailto:${email}`}
                  className={cn(
                    "inline-flex h-10 w-10 items-center justify-center rounded-full",
                    "ring-1 ring-ink/15 hover:bg-ink/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-acid"
                  )}
                  aria-label={t("actions.openEmail")}
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-[26px] bg-bone p-6 ring-1 ring-ink/10 shadow-stroke">
            <div className="text-xs font-medium tracking-wider text-mist uppercase">
              {t("contact.cards.timezone.title")}
            </div>
            <div className="mt-3 font-display text-xl font-semibold tracking-tight">
              {t("contact.cards.timezone.value")}
            </div>
            <div className="mt-2 text-sm text-mist">{t("contact.cards.timezone.hint")}</div>
          </div>
        </section>

        <section className="md:col-span-7">
          <div className="rounded-[26px] bg-bone p-6 ring-1 ring-ink/10 shadow-stroke md:p-8">
            <div className="text-xs font-medium tracking-wider text-mist uppercase">
              {t("contact.form.title")}
            </div>

            <div className="mt-6 grid gap-4">
              <div>
                <label className="text-xs font-medium tracking-wider text-mist uppercase">
                  {t("contact.form.name")}
                </label>
                <input
                  value={form.name}
                  onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
                  onBlur={() => setTouched((s) => ({ ...s, name: true }))}
                  className={cn(
                    "mt-2 w-full rounded-2xl bg-bone px-4 py-3 text-sm outline-none",
                    "ring-1 ring-ink/15 focus:ring-2 focus:ring-acid"
                  )}
                />
                {field("name").show ? <div className="mt-2 text-xs text-ink">{field("name").msg}</div> : null}
              </div>

              <div>
                <label className="text-xs font-medium tracking-wider text-mist uppercase">
                  {t("contact.form.email")}
                </label>
                <input
                  value={form.email}
                  onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))}
                  onBlur={() => setTouched((s) => ({ ...s, email: true }))}
                  className={cn(
                    "mt-2 w-full rounded-2xl bg-bone px-4 py-3 text-sm outline-none",
                    "ring-1 ring-ink/15 focus:ring-2 focus:ring-acid"
                  )}
                />
                {field("email").show ? (
                  <div className="mt-2 text-xs text-ink">{field("email").msg}</div>
                ) : null}
              </div>

              <div>
                <label className="text-xs font-medium tracking-wider text-mist uppercase">
                  {t("contact.form.message")}
                </label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm((s) => ({ ...s, message: e.target.value }))}
                  onBlur={() => setTouched((s) => ({ ...s, message: true }))}
                  rows={6}
                  className={cn(
                    "mt-2 w-full resize-none rounded-2xl bg-bone px-4 py-3 text-sm outline-none",
                    "ring-1 ring-ink/15 focus:ring-2 focus:ring-acid"
                  )}
                />
                {field("message").show ? (
                  <div className="mt-2 text-xs text-ink">{field("message").msg}</div>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <ActionButton
                  onClick={() => {
                    setTouched({ name: true, email: true, message: true });
                    if (canSend) openMail();
                  }}
                  className="gap-2"
                >
                  <Send className="h-4 w-4" />
                  {t("contact.form.send")}
                </ActionButton>
                <ActionButton to="/resources" intent="ghost" className="gap-2">
                  {t("nav.resources")}
                </ActionButton>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
