"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

/** Marks the "On this page" entry of the section currently being read. */
export default function DocsSpy() {
  useEffect(() => {
    // arrived from the docs sidebar: glide up to the guide (not a jump to the page top, not a flash)
    let glide: gsap.core.Tween | undefined;
    try {
      const from = sessionStorage.getItem("dc-keep");
      if (from) {
        const done = () => sessionStorage.removeItem("dc-keep"); // kept until used, so a dev double-mount can't drop it
        const g = document.querySelector<HTMLElement>(".dc-guide");
        if (g) {
          const target = g.getBoundingClientRect().top + window.scrollY - 40; // leaves room under the fixed header
          const start = Math.max(0, Number(from) || 0);
          if (start > target + 4 && !prefersReducedMotion()) {
            const pos = { y: start };
            window.scrollTo({ top: start, behavior: "instant" });
            glide = gsap.to(pos, {
              y: target,
              duration: Math.min(1.1, 0.5 + (start - target) / 4000),
              ease: "power3.inOut",
              onUpdate: () => window.scrollTo({ top: pos.y, behavior: "instant" }),
              onComplete: done,
            });
          } else {
            window.scrollTo({ top: target, behavior: "instant" });
            done();
          }
        }
      }
    } catch {}
    if (prefersReducedMotion()) return;
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".dc-toc a"));
    const set = (id: string) => links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === `#${id}`));
    const sts = Array.from(document.querySelectorAll<HTMLElement>(".dc-sec")).map((s) =>
      ScrollTrigger.create({
        trigger: s,
        start: "top 45%",
        end: "bottom 45%",
        onToggle: (self) => self.isActive && set(s.id),
      }),
    );
    return () => { glide?.kill(); sts.forEach((s) => s.kill()); };
  }, []);
  return null;
}
