import { ViewTransition } from "react";

const directional = {
  "nav-forward": "nav-forward",
  "nav-back": "nav-back",
  default: "none",
} as const;

/**
 * Wraps page content so route navigations tagged with `nav-forward` or
 * `nav-back` transition types slide directionally. Untyped transitions
 * (initial loads, browser back/forward) render without animation.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter={directional} exit={directional} default="none">
      {children}
    </ViewTransition>
  );
}
