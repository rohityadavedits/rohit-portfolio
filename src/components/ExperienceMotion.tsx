"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function ExperienceMotion({ children }: { children: ReactNode }) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timeline = container.current;
    if (!timeline || !("IntersectionObserver" in window)) return;

    const revealThreshold = 0.25;
    // Start when the entry is visible enough to see the reveal. Reset only after it leaves.
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) {
          entry.target.removeAttribute("data-experience-visible");
        } else if (entry.intersectionRatio >= revealThreshold) {
          entry.target.setAttribute("data-experience-visible", "");
        }
      }
    }, { threshold: [0, revealThreshold] });

    timeline.setAttribute("data-experience-motion-ready", "");
    for (const element of timeline.querySelectorAll(".experience-entry")) {
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      timeline.removeAttribute("data-experience-motion-ready");
    };
  }, []);

  return <div ref={container}>{children}</div>;
}
