import type React from "react";
import { Link } from "react-router-dom";

import { cn } from "@/lib/utils";

type Props = {
  to?: string;
  intent?: "primary" | "ghost";
} & React.ButtonHTMLAttributes<HTMLButtonElement> &
  React.AnchorHTMLAttributes<HTMLAnchorElement>;

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium tracking-wide transition will-change-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-acid focus-visible:ring-offset-2 focus-visible:ring-offset-bone dark:focus-visible:ring-offset-bone";

const variants = {
  primary:
    "bg-ink text-bone shadow-poster ring-1 ring-ink/10 hover:-translate-y-0.5 hover:shadow-[0_18px_70px_rgb(0_0_0_/_0.28)] active:translate-y-0",
  ghost:
    "bg-transparent text-ink ring-1 ring-ink/15 hover:bg-ink/5 active:bg-ink/10 dark:hover:bg-ink/10 dark:active:bg-ink/15",
} as const;

export default function ActionButton({
  to,
  intent = "primary",
  className,
  children,
  ...props
}: Props) {
  const cls = cn(base, variants[intent], className);

  if (to) {
    return (
      <Link to={to} className={cls} {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </Link>
    );
  }

  return (
    <button className={cls} type="button" {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
