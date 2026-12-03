"use client";

import { useEffect } from "react";

export function ScrollMotion() {
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const targets = new Set<HTMLElement>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            target.dataset.revealState = "visible";
            observer.unobserve(target);
            targets.delete(target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -7% 0px" },
    );

    const observe = (element: Element) => {
      if (!(element instanceof HTMLElement) || targets.has(element)) return;

      if (element.getBoundingClientRect().top > window.innerHeight * 0.92) {
        element.dataset.revealState = "pending";
      }

      targets.add(element);
      observer.observe(element);
    };

    const scan = (root: ParentNode) => {
      if (root instanceof Element && root.matches("[data-reveal]")) observe(root);
      root.querySelectorAll("[data-reveal]").forEach(observe);
    };

    scan(document);
    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (node instanceof Element) scan(node);
        });
      }
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
      targets.clear();
    };
  }, []);

  return null;
}
