import { Check } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Features() {
  const { t } = useTranslation();
  const sections = t("features.sections", { returnObjects: true }) as Array<{
    title: string;
    points: string[];
  }>;

  return (
    <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
      <header className="max-w-2xl">
        <h1 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
          {t("features.title")}
        </h1>
        <p className="mt-4 text-base text-mist md:text-lg">{t("features.subtitle")}</p>
      </header>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {sections.map((s) => (
          <section key={s.title} className="rounded-[26px] bg-bone p-6 ring-1 ring-ink/10 shadow-stroke">
            <div className="text-xs font-medium tracking-wider text-mist uppercase">Module</div>
            <h2 className="mt-3 font-display text-xl font-semibold tracking-tight">{s.title}</h2>
            <ul className="mt-4 space-y-3 text-sm text-mist">
              {s.points.map((p) => (
                <li key={p} className="flex gap-2">
                  <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-ink text-bone">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
