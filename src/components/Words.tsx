import { Children, Fragment, cloneElement, isValidElement, type CSSProperties, type ReactElement, type ReactNode } from "react";

/** Elements whose text is split word by word (everything else, e.g. a citation, moves as one unit). */
const SPLIT_INTO = new Set(["em", "strong", "span", "b", "i"]);

function split(node: ReactNode, n: { i: number }): ReactNode {
  if (typeof node === "string" || typeof node === "number") {
    return String(node).split(/(\s+)/).map((part, k) =>
      part === "" || /^\s+$/.test(part)
        ? part
        : <span key={k} className="w" style={{ "--i": n.i++ } as CSSProperties}>{part}</span>,
    );
  }
  if (Array.isArray(node)) return Children.map(node, (c) => split(c, n));
  if (isValidElement(node)) {
    const el = node as ReactElement<{ children?: ReactNode }>;
    if (el.type === Fragment) return Children.map(el.props.children, (c) => split(c, n));
    if (typeof el.type === "string" && SPLIT_INTO.has(el.type)) {
      return cloneElement(el, undefined, split(el.props.children, n));
    }
    return <span className="w" style={{ "--i": n.i++ } as CSSProperties}>{el}</span>;
  }
  return node;
}

/**
 * Splits a heading's text into word spans (at build time, so nothing shifts on load) for the
 * blur-up word reveal. The parent sets the trigger: data-reveal="words" plays it on scroll,
 * data-words="load" plays it once on page load. Spaces stay real text, so lines wrap naturally
 * and screen readers read the heading as normal text.
 */
export default function Words({ children }: { children: ReactNode }) {
  return <>{split(children, { i: 0 })}</>;
}
