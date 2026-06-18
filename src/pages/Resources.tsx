import { useTranslation } from "react-i18next";

import FaqList from "@/components/FaqList";

export default function Resources() {
  const { t } = useTranslation();

  return (
    <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
      <header className="max-w-2xl">
        <h1 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
          {t("resources.title")}
        </h1>
        <p className="mt-4 text-base text-mist md:text-lg">{t("resources.subtitle")}</p>
      </header>

      <FaqList />
    </div>
  );
}
