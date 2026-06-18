import { useEffect } from "react";
import { useTranslation } from "react-i18next";

export function useDocumentMeta() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const title = t("meta.title");
    const desc = t("meta.description");

    document.title = title;

    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", desc);
    }

    document.documentElement.lang = i18n.language;
  }, [i18n.language, t, i18n]);
}
