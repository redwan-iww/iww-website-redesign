import { createElement } from "react";
import { icons, type IconName } from "./icons";

type IconProps = {
  name: IconName;
  /** Size in px (width and height). Default 24. */
  size?: number;
  /** Give a label only when the icon means something on its own (e.g. a social link with no text).
   *  Without a label the icon is decorative and hidden from screen readers. */
  label?: string;
  className?: string;
};

/**
 * Inline SVG icon (server component, no client JS).
 * Colour comes from the parent's text colour (currentColor), so set it with CSS tokens.
 */
export function Icon({ name, size = 24, label, className }: IconProps) {
  const shape = icons[name];
  if (!shape) return null; // unknown name (e.g. picked in Sanity before the code has it): no icon, no crash
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={shape.filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      {shape.els.map(([tag, attrs], i) => createElement(tag, { key: i, ...attrs }))}
    </svg>
  );
}

export type { IconName };
