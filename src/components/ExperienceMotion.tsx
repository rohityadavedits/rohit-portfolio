"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function ExperienceMotion({ children }: { children: ReactNode }) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!container.current || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        entry.target.toggleAttribute("data-experience-visible", entry.intersectionRatio >= 0.15);
      }
    }, { rootMargin: "-64px 0px -56px", threshold: 0.15 });

    for (const element of container.current.querySelectorAll(".experience-track, .experience-entry")) {
      observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  return <div ref={container}>{children}</div>;
}
