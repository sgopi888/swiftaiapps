"use client";

import { useEffect } from "react";
import { animate, createScope, onScroll, splitText, stagger } from "animejs";

/** Headline letter reveal plus card/paragraph rise-in for the restaurant page; skipped under reduced motion. */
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

      // Cards and intro copy: rise + fade once, staggered among siblings.
      const groups = new Map<Element, HTMLElement[]>();
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        const p = el.parentElement!;
        groups.set(p, [...(groups.get(p) ?? []), el]);
      });
      groups.forEach((els, parent) => {
        animate(els, {
          opacity: { from: 0 },
          y: { from: 24 },
          duration: 700,
          ease: "out(3)",
          delay: stagger(60),
          autoplay: onScroll({ target: parent, enter: "bottom top", repeat: false }),
        });
      });
    });
    return () => scope.revert();
  }, [selector]);

  return null;
}
