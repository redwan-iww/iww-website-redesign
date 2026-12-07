import { SHELL } from "@/lib/shell";

/**
 * " (27 ratings)" after an extension's Marketplace rating. Short form "(27)" shows only the
 * number; screen readers still hear "27 ratings".
 */
export function RatingCount({ count, short = false }: { count?: number; short?: boolean }) {
  if (!count) return null;
  const word = SHELL.cards.ratingsWord;
  return short ? (
    <span>
      {" "}({count}
      <span className="visually-hidden"> {word}</span>)
    </span>
  ) : (
    <span>
      {" "}({count} {word})
    </span>
  );
}
