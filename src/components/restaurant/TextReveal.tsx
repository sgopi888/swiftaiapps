"use client";

import { useEffect } from "react";
import { animate, createScope, onScroll, splitText, stagger } from "animejs";

/** Word-by-word reveal for the page's headings; text only, honours reduced motion. */
export function TextReveal({ selector = "h1, h2" }: { selector?: string }) {
  useEffect(() => {
    const scope = createScope({
      mediaQueries: { reduceMotion: "(prefers-reduced-motion: reduce)" },
    }).add((self) => {
      if (self?.matches.reduceMotion) return;
      document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
        const split = splitText(el, { words: true });
        animate(split.words, {
          opacity: { from: 0 },
          y: { from: "0.4em" },
          duration: 700,
          ease: "out(3)",
          delay: stagger(60),
          autoplay: onScroll({ target: el, enter: "bottom top" }),
        });
      });
    });
    return () => scope.revert();
  }, [selector]);

  return null;
}
