"use client";

import { useEffect, useRef } from "react";
import { gsap, INTRO_EVENT, prefersReducedMotion } from "@/lib/gsap";

const WORD = "UNOPAY".split("");

export default function Loader() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const w = window as unknown as { __introDone?: boolean };
    const html = document.documentElement;

    const finish = () => {
      w.__introDone = true;
      html.style.overflow = "";
      el.style.display = "none";
      window.dispatchEvent(new Event(INTRO_EVENT));
    };

    if (prefersReducedMotion()) {
      finish();
      return;
    }

    window.scrollTo(0, 0);
    html.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      gsap.set(".loader-word span", { opacity: 0, filter: "blur(14px)", y: 12 });
      gsap.set(".loader-mist", { yPercent: 35, opacity: 0 });

      const tl = gsap.timeline({ onComplete: finish });
      tl.to(".loader-word span", {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: "power3.out",
      })
        .to(
          ".loader-mist",
          { yPercent: 0, opacity: 0.85, duration: 1.6, ease: "power2.out" },
          0.15,
        )
        .to(".loader-word", { y: -14, opacity: 0, duration: 0.6, ease: "power2.in" }, 1.7)
        .to(el, { opacity: 0, duration: 0.8, ease: "power2.inOut" }, 2.0);
    }, el);

    return () => {
      ctx.revert();
      html.style.overflow = "";
    };
  }, []);

  return (
    <div className="loader" ref={root} aria-hidden>
      <div className="loader-mist">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/ui/landscape.png" alt="" />
      </div>
      <div className="loader-word">
        {WORD.map((c, i) => (
          <span key={i}>{c}</span>
        ))}
      </div>
    </div>
  );
}
