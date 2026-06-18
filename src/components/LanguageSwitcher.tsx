import { useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";

import { cn } from "@/lib/utils";

type Lang = "en" | "ja" | "ko";

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const [open, setOpen] = useState(false);

  const current = (i18n.language?.split("-")[0] as Lang) || "en";

  const options = useMemo(
    () =>
      [
        { value: "en" as const, label: `${t("language.en")} · EN` },
        { value: "ja" as const, label: `${t("language.ja")} · JA` },
        { value: "ko" as const, label: `${t("language.ko")} · KO` }
      ].filter((x) => x.value !== current),
    [current, t]
  );

  const change = async (lng: Lang) => {
    setOpen(false);
    await i18n.changeLanguage(lng);
  };

  return (
    <div className="relative">
      <button
        type="button"
        aria-label={t("language.label")}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "group inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-medium tracking-wider",
          "ring-1 ring-ink/15 hover:bg-ink/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-acid focus-visible:ring-offset-2 focus-visible:ring-offset-bone",
          "dark:hover:bg-ink/10 dark:focus-visible:ring-offset-bone"
        )}
      >
        <span className="uppercase">{current}</span>
        <ChevronDown className={cn("h-4 w-4 transition", open ? "rotate-180" : "rotate-0")} />
      </button>

      {open ? (
        <div
          role="menu"
          className={cn(
            "absolute right-0 z-20 mt-2 w-44 overflow-hidden rounded-2xl bg-bone shadow-poster ring-1 ring-ink/10",
            "dark:bg-bone"
          )}
        >
          <div className="p-2">
            {options.map((opt) => (
              <button
                key={opt.value}
                type="button"
                role="menuitem"
                onClick={() => void change(opt.value)}
                className={cn(
                  "flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm",
                  "hover:bg-ink/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-acid"
                )}
              >
                <span>{opt.label}</span>
                <span className="text-xs text-mist">{opt.value.toUpperCase()}</span>
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
