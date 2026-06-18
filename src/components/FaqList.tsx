import { useMemo, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { useTranslation } from "react-i18next";

import { FAQ } from "@/content/faq";
import { cn } from "@/lib/utils";

export default function FaqList() {
  const { t } = useTranslation();
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(FAQ[0]?.id ?? null);

  const normalized = query.trim().toLowerCase();

  const items = useMemo(() => {
    if (!normalized) return FAQ;

    return FAQ.filter((item) => {
      const q = t(item.qKey).toLowerCase();
      const a = t(item.aKey).toLowerCase();
      const tag = item.tags.join(" ").toLowerCase();
      return q.includes(normalized) || a.includes(normalized) || tag.includes(normalized);
    });
  }, [normalized, t]);

  return (
    <section aria-label={t("resources.faq.a11yLabel")} className="mt-8">
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mist" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("resources.searchPlaceholder")}
          className={cn(
            "w-full rounded-2xl bg-bone px-10 py-3 text-sm outline-none",
            "ring-1 ring-ink/15 focus:ring-2 focus:ring-acid"
          )}
        />
      </div>

      <div className="mt-6 space-y-3">
        {items.length === 0 ? (
          <div className="rounded-[26px] bg-bone p-6 text-sm text-mist ring-1 ring-ink/10 shadow-stroke">
            {t("resources.empty")}
          </div>
        ) : null}

        {items.map((item) => {
          const open = openId === item.id;
          return (
            <div key={item.id} className="rounded-[26px] bg-bone ring-1 ring-ink/10 shadow-stroke">
              <button
                type="button"
                className={cn(
                  "flex w-full items-start justify-between gap-4 px-6 py-5 text-left",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-acid rounded-[26px]"
                )}
                onClick={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
                aria-expanded={open}
              >
                <div>
                  <div className="text-xs font-medium tracking-wider text-mist uppercase">
                    {item.tags[0]}
                  </div>
                  <div className="mt-2 font-display text-lg font-semibold tracking-tight">
                    {t(item.qKey)}
                  </div>
                </div>
                <ChevronDown className={cn("mt-2 h-5 w-5 text-mist transition", open ? "rotate-180" : "")} />
              </button>
              {open ? (
                <div className="px-6 pb-6">
                  <div className="text-sm text-mist">{t(item.aKey)}</div>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}
