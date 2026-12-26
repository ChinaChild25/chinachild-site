import Link from "next/link";
import type { ReactNode } from "react";
import { AUTOLINK_TERMS } from "@/lib/blog-autolink-terms";

/**
 * Auto-linker for blog body text.
 *
 * Walks each paragraph/list-item once and replaces the FIRST occurrence of any
 * known term with a contextual internal link to the relevant money page or
 * trust page. Links never repeat in the same paragraph (prevents over-linking).
 * Per-article we cap the total auto-link count to avoid spam.
 */

// Long-form blog posts are 1500-2500 words; 18 keeps link density below
// roughly one internal link per 100-140 words while covering glossary terms.
const MAX_AUTO_LINKS_PER_ARTICLE = 18;

type LinkerState = {
  used: Set<string>;
  total: number;
  selfHref?: string;
};

function autolinkOne(text: string, state: LinkerState): ReactNode[] | string {
  if (state.total >= MAX_AUTO_LINKS_PER_ARTICLE) return text;

  for (const term of AUTOLINK_TERMS) {
    if (state.used.has(term.href)) continue;
    if (state.selfHref && term.href === state.selfHref) continue;
    const m = text.match(term.match);
    if (!m || m.index === undefined) continue;

    const before = text.slice(0, m.index);
    const matched = text.slice(m.index, m.index + m[0].length);
    const after = text.slice(m.index + m[0].length);
    state.used.add(term.href);
    state.total += 1;

    // Recurse into the trailing slice with mutated state
    const tail = autolinkOne(after, state);
    return [
      before,
      <Link
        key={`auto-${term.href}-${m.index}`}
        href={term.href}
        className="font-semibold text-[#1b1b1b] underline underline-offset-4 decoration-[rgba(0,0,0,0.18)] hover:decoration-[rgba(0,0,0,0.6)]"
      >
        {matched}
      </Link>,
      ...(typeof tail === "string" ? [tail] : tail),
    ];
  }

  return text;
}

export function makeAutolinker(currentSlug?: string) {
  const selfHref = currentSlug ? `/blog/${currentSlug}` : undefined;
  const state: LinkerState = { used: new Set(), total: 0, selfHref };
  return (text: string): ReactNode | string => {
    const result = autolinkOne(text, state);
    return result;
  };
}
