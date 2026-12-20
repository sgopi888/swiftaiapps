"use client";

import { useEffect } from "react";
import { animate, createScope, onScroll, splitText, stagger } from "animejs";

/** Letter-by-letter reveal for the page's headings; text only, honours reduced motion. */
export function TextReveal({ selector = "h1, h2" }: { selector?: string }) {
  useEffect(() => {
    const scope = createScope({
      mediaQueries: { reduceMotion: "(prefers-reduced-motion: reduce)" },
    }).add((self) => {
      if (self?.matches.reduceMotion) return;
      document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
        // splitText flattens nested markup (kills the gradient span), so split only
        // plain text nodes and animate styled child elements whole.
        const targets: Element[] = [];
        el.childNodes.forEach((n) => {
          if (n.nodeType === Node.TEXT_NODE && n.textContent?.trim()) {
            const wrap = document.createElement("span");
            n.replaceWith(wrap);
            wrap.textContent = n.textContent;
            targets.push(...splitText(wrap, { chars: true }).chars);
          } else if (n instanceof HTMLElement && n.tagName !== "BR") {
            n.style.display = "inline-block";
            targets.push(n);
          }
        });
        animate(targets, {
          opacity: { from: 0 },
          y: { from: "1.1em" },
          rotate: { from: 8 },
          filter: { from: "blur(12px)" },
          duration: 1100,
          ease: "out(4)",
          delay: stagger(28),
          autoplay: el.tagName === "H1" ? true : onScroll({ target: el, enter: "bottom top" }),
        });
      });
    });
    return () => scope.revert();
  }, [selector]);

  return null;
}
