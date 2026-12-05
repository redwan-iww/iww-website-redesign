import Link from "next/link";
import type { ReactNode } from "react";
import s from "./Button.module.css";

type Common = {
  children: ReactNode;
  /** primary = coral fill (one per screen); secondary = outline. */
  variant?: "primary" | "secondary";
  /** Background the button sits on (sets the secondary outline colour). */
  tone?: "light" | "dark";
  /** sm = header "Book" button (44px tall). */
  size?: "md" | "sm";
  /** Full width: always, or only below 768px (as in the mobile mocks). */
  fullWidth?: "always" | "mobile";
  className?: string;
};

type AsLink = Common & {
  href: string;
  /** Opens another site in a new tab (e.g. the Zoho Marketplace listing). */
  external?: boolean;
  type?: never;
  onClick?: never;
};
type AsButton = Common & {
  href?: never;
  type?: "button" | "submit";
  onClick?: () => void;
};

/**
 * Button. Renders a link when given href, otherwise a <button>.
 * Label must start with a verb (never "Submit"); it is shown in uppercase by CSS.
 */
export function Button(props: AsLink | AsButton) {
  const { children, variant = "primary", tone = "light", size = "md", fullWidth, className } = props;

  const classes = [
    s.button,
    s[variant],
    variant === "secondary" ? s[tone] : undefined,
    size === "sm" ? s.sm : undefined,
    fullWidth === "always" ? s.full : fullWidth === "mobile" ? s.fullMobile : undefined,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (props.href !== undefined) {
    if (props.external) {
      return (
        <a href={props.href} className={classes} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      );
    }
    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={props.type ?? "button"} onClick={props.onClick} className={classes}>
      {children}
    </button>
  );
}
