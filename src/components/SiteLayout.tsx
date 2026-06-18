import { Outlet } from "react-router-dom";

import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";

export default function SiteLayout() {
  useDocumentMeta();

  return (
    <div className="min-h-dvh">
      <SiteHeader />

      <main className="relative">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgb(var(--acid)/0.24),transparent_60%)] blur-2xl" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(var(--ink)/0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgb(var(--ink)/0.06)_1px,transparent_1px)] bg-[size:36px_36px] opacity-[0.45]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgb(var(--ink)/0.05),transparent_38%),radial-gradient(circle_at_80%_30%,rgb(var(--ink)/0.04),transparent_45%)]" />
        </div>

        <div className="relative">
          <Outlet />
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
