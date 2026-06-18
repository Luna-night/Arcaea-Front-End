import { ArrowRight, Sparkle } from "lucide-react";
import { useTranslation } from "react-i18next";

import ActionButton from "@/components/ActionButton";
import { cn } from "@/lib/utils";

export default function Home() {
  const { t } = useTranslation();
  const highlights = t("home.highlights.items", { returnObjects: true }) as Array<{
    title: string;
    desc: string;
  }>;

  return (
    <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
      <section className="grid gap-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full bg-ink/5 px-3 py-2 text-xs font-medium tracking-wider">
            <Sparkle className="h-4 w-4" />
            <span className="uppercase">{t("home.hero.eyebrow")}</span>
          </div>

          <h1 className="mt-6 font-display text-[40px] font-semibold leading-[0.98] tracking-tight md:text-[64px]">
            {t("home.hero.title")}
          </h1>
          <p className="mt-5 max-w-xl text-base text-mist md:text-lg">
            {t("home.hero.subtitle")}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ActionButton to="/features">
              <span>{t("actions.learnMore")}</span>
              <ArrowRight className="h-4 w-4" />
            </ActionButton>
            <ActionButton to="/contact" intent="ghost">
              {t("actions.contactUs")}
            </ActionButton>
          </div>
        </div>

        <div className="md:col-span-5">
          <div
            className={cn(
              "relative overflow-hidden rounded-[28px] bg-bone shadow-poster ring-1 ring-ink/10",
              "p-6 md:p-7"
            )}
          >
            <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle_at_center,rgb(var(--acid)/0.55),transparent_60%)] blur-2xl" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(var(--ink)/0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgb(var(--ink)/0.08)_1px,transparent_1px)] bg-[size:28px_28px] opacity-[0.35]" />
            <div className="relative">
              <div className="text-xs font-medium tracking-wider text-mist uppercase">Locale preview</div>
              <div className="mt-4 space-y-4">
                <div className="rounded-2xl bg-ink/5 p-4">
                  <div className="text-sm font-medium">English</div>
                  <div className="mt-1 text-sm text-mist">One structure. Three languages.</div>
                </div>
                <div className="rounded-2xl bg-ink/5 p-4">
                  <div className="text-sm font-medium">日本語</div>
                  <div className="mt-1 text-sm text-mist">同じ構造で、三言語。</div>
                </div>
                <div className="rounded-2xl bg-ink/5 p-4">
                  <div className="text-sm font-medium">한국어</div>
                  <div className="mt-1 text-sm text-mist">한 구조, 세 언어.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-14 md:mt-20">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
              {t("home.highlights.title")}
            </h2>
          </div>
          <div className="hidden text-sm text-mist md:block">01 / 03</div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {highlights.map((h) => (
            <div
              key={h.title}
              className="rounded-[26px] bg-bone p-6 ring-1 ring-ink/10 shadow-stroke hover:-translate-y-0.5 hover:shadow-poster transition"
            >
              <div className="text-xs font-medium tracking-wider text-mist uppercase">Signal</div>
              <div className="mt-3 font-display text-xl font-semibold tracking-tight">{h.title}</div>
              <div className="mt-3 text-sm text-mist">{h.desc}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14 md:mt-20">
        <div className="rounded-[32px] bg-ink p-8 text-bone shadow-poster md:p-10">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
                {t("home.cta.title")}
              </h3>
              <p className="mt-3 text-bone/75">{t("home.cta.subtitle")}</p>
            </div>
            <div className="md:col-span-4 md:flex md:justify-end">
              <ActionButton to="/resources" className="bg-bone text-ink hover:bg-bone/95">
                {t("nav.resources")}
                <ArrowRight className="h-4 w-4" />
              </ActionButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
