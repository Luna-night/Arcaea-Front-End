import { useTranslation } from "react-i18next";

import ActionButton from "@/components/ActionButton";

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-xl rounded-[32px] bg-bone p-8 ring-1 ring-ink/10 shadow-stroke">
        <div className="text-xs font-medium tracking-wider text-mist uppercase">404</div>
        <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight">{t("notFound.title")}</h1>
        <p className="mt-3 text-sm text-mist">{t("notFound.subtitle")}</p>
        <div className="mt-6">
          <ActionButton to="/">{t("notFound.back")}</ActionButton>
        </div>
      </div>
    </div>
  );
}
