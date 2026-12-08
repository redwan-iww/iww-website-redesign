import { Button } from "@/components/Button/Button";
import { Icon } from "@/components/Icon/Icon";
import type { Link } from "@/sanity/types";
import s from "./PartnerStrip.module.css";

type Props = {
  label?: string; // small amber label, e.g. "For Zoho partners"; empty = hidden
  text: string;
  link: Link; // "Partner with us" → /partners/
  className?: string;
};

/**
 * White-label offer for Zoho partners, as a solid indigo strip with an outline button
 * (user decisions 2026-12-08), so partners can't miss it. Not a "What we do" service.
 */
export function PartnerStrip({ label, text, link, className = "" }: Props) {
  return (
    <div className={`on-dark ${s.strip} ${className}`}>
      <span className={s.icon} aria-hidden="true">
        <Icon name="users" size={24} />
      </span>
      <p className={s.body}>
        {label && <span className={s.label}>{label}</span>}
        <span>{text}</span>
      </p>
      <Button href={link.href} variant="secondary" tone="dark" fullWidth="mobile" className={s.button}>
        {/* Buttons carry no arrow; the Sanity label may end with one. */}
        {link.label.replace(/s*→$/, "")}
      </Button>
    </div>
  );
}
