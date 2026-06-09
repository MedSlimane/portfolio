"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

// Distinguishes the first hydration (hard load) from client-side navigations.
// Entrance animations only play on hard loads; navigations are animated by
// view transitions instead, so content must be visible immediately.
let isInitialLoad = true;

/**
 * Progressive-enhancement animation layer. The server-rendered markup is
 * tagged with data attributes; a blocking inline script adds `js` to <html>
 * so CSS can hide tagged elements before this layer animates them in:
 *
 * - `data-split`   headline revealed line by line with SplitText masks
 * - `data-animate` entrance fade-up, staggered in DOM order
 * - `data-reveal`  fade-up when scrolled into view (below-the-fold only)
 */
export function PageEffects() {
  useGSAP(() => {
    const runEntrance = isInitialLoad;
    isInitialLoad = false;

    const splitTargets = gsap.utils.toArray<HTMLElement>("[data-split]");
    const animateTargets = gsap.utils.toArray<HTMLElement>("[data-animate]");
    const revealTargets = gsap.utils.toArray<HTMLElement>("[data-reveal]");

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion || !runEntrance) {
      gsap.set([...splitTargets, ...animateTargets, ...revealTargets], {
        autoAlpha: 1,
      });
      if (reducedMotion) return;
    }

    if (runEntrance) {
      for (const target of splitTargets) {
        gsap.set(target, { autoAlpha: 1 });
        SplitText.create(target, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.fromTo(
              self.lines,
              { yPercent: 110 },
              {
                yPercent: 0,
                duration: 1,
                stagger: 0.09,
                ease: "power4.out",
              },
            ),
        });
      }

      if (animateTargets.length > 0) {
        gsap.fromTo(
          animateTargets,
          { y: 24, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            stagger: 0.08,
            delay: 0.25,
            ease: "power3.out",
          },
        );
      }
    }

    for (const target of revealTargets) {
      // Elements already in (or near) the viewport reveal immediately;
      // animating them on load would lag behind the entrance sequence.
      if (target.getBoundingClientRect().top <= window.innerHeight * 0.92) {
        gsap.set(target, { autoAlpha: 1 });
        continue;
      }

      gsap.fromTo(
        target,
        { y: 28, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: target,
            start: "top 88%",
            once: true,
          },
        },
      );
    }
  }, []);

  return null;
}
