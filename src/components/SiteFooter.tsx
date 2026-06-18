import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { cn } from "@/lib/utils";

export default function SiteFooter() {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-ink/10">
      <div className="mx-auto grid max-w-6xl gap-6 px-6 py-10 md:grid-cols-3">
        <div className="space-y-3">
          <div className="font-display text-lg font-semibold tracking-tight">Atlas</div>
          <div className="text-sm text-mist">
            {t("meta.description")}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <NavLink to="/" className={({ isActive }) => cn("hover:underline", isActive ? "underline" : "")}>
            {t("nav.home")}
          </NavLink>
          <NavLink
            to="/features"
            className={({ isActive }) => cn("hover:underline", isActive ? "underline" : "")}
          >
            {t("nav.features")}
          </NavLink>
          <NavLink
            to="/resources"
            className={({ isActive }) => cn("hover:underline", isActive ? "underline" : "")}
          >
            {t("nav.resources")}
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) => cn("hover:underline", isActive ? "underline" : "")}
          >
            {t("nav.contact")}
          </NavLink>
        </div>

        <div className="space-y-3 text-sm">
          <div className="text-mist">hello@example.com</div>
          <div className="text-mist">Asia/Hong Kong (UTC+8)</div>
        </div>
      </div>

      <div className="border-t border-ink/10 px-6 py-4 text-center text-xs text-mist">
        © {new Date().getFullYear()} Atlas
      </div>
    </footer>
  );
}
