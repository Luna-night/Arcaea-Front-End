import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { cn } from "@/lib/utils";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import ThemeToggle from "@/components/ThemeToggle";

const linkBase =
  "rounded-full px-3 py-2 text-xs font-medium tracking-wider uppercase transition focus:outline-none focus-visible:ring-2 focus-visible:ring-acid focus-visible:ring-offset-2 focus-visible:ring-offset-bone dark:focus-visible:ring-offset-bone";

export default function SiteHeader() {
  const { t } = useTranslation();

  return (
    <header className="sticky top-0 z-30 border-b border-ink/10 bg-bone/75 backdrop-blur dark:bg-bone/65">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <NavLink to="/" className="group inline-flex items-center gap-3">
          <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-ink text-bone shadow-poster">
            <span className="font-display text-sm font-semibold tracking-wide">A</span>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-base font-semibold tracking-tight">Atlas</span>
            <span className="text-[11px] text-mist">EN · JA · KO</span>
          </span>
        </NavLink>

        <nav className="hidden items-center gap-1 md:flex">
          <NavLink
            to="/"
            className={({ isActive }) =>
              cn(linkBase, isActive ? "bg-ink text-bone shadow-stroke" : "hover:bg-ink/5")
            }
          >
            {t("nav.home")}
          </NavLink>
          <NavLink
            to="/features"
            className={({ isActive }) =>
              cn(linkBase, isActive ? "bg-ink text-bone shadow-stroke" : "hover:bg-ink/5")
            }
          >
            {t("nav.features")}
          </NavLink>
          <NavLink
            to="/resources"
            className={({ isActive }) =>
              cn(linkBase, isActive ? "bg-ink text-bone shadow-stroke" : "hover:bg-ink/5")
            }
          >
            {t("nav.resources")}
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              cn(linkBase, isActive ? "bg-ink text-bone shadow-stroke" : "hover:bg-ink/5")
            }
          >
            {t("nav.contact")}
          </NavLink>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
