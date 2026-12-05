"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

const COLS: [string, [string, string][]][] = [
  ["Product", [["Features", "/#features"], ["Security", "/#security"], ["Savings goals", "/#features"], ["Fee schedule", "/#features"]]],
  ["Company", [["About", "/#about"], ["Careers", "#"], ["Press", "#"], ["Contact", "/#waitlist"]]],
  ["Resources", [["Blog", "#"], ["FAQ", "/#faq"], ["Help Center", "/#faq"]]],
  ["Legal", [["Privacy Policy", "#"], ["Terms of Service", "#"], ["Cookie Policy", "#"], ["Accessibility", "#"]]],
];

const SOCIALS = [
  ["Instagram", "social-instagram.svg"],
  ["LinkedIn", "social-linkedin.svg"],
  ["X", "social-x.svg"],
] as const;

// deterministic "random" so server and client render the same fireflies
const FLIES = Array.from({ length: 16 }, (_, i) => {
  const r = (n: number) => ((Math.sin(i * 97.13 + n * 12.9898) * 43758.5453) % 1 + 1) % 1;
  return {
    left: `${Math.round(r(1) * 96) + 2}%`,
    top: `${Math.round(r(2) * 70) + 10}%`,
    size: 3 + Math.round(r(3) * 4),
    dur: 7 + Math.round(r(4) * 9),
    delay: -Math.round(r(5) * 12),
    dx: Math.round((r(6) - 0.5) * 120),
  };
});

export default function Footer() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = root.current!;
    const ctx = gsap.context(() => {
      // layered ridgelines drift sideways as the footer scrolls into view
      gsap.fromTo(
        ".ridge.r1",
        { xPercent: -6 },
        { xPercent: 6, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom bottom", scrub: 1 } },
      );
      gsap.fromTo(
        ".ridge.r2",
        { xPercent: 5 },
        { xPercent: -5, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom bottom", scrub: 1 } },
      );

      // columns
      gsap.from(".footer-col", {
        opacity: 0,
        y: 28,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".footer-top", start: "top 90%" },
      });
      gsap.from(".footer hr", {
        scaleX: 0,
        transformOrigin: "left",
        duration: 1.3,
        stagger: 0.15,
        ease: "power3.inOut",
        scrollTrigger: { trigger: ".footer-top", start: "top 85%" },
      });

      // the giant wordmark rises letter by letter when it comes into view
      gsap.set(".f-word .ch", { yPercent: 110 });
    }, el);

    const word = el.querySelector(".f-word");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        gsap.to(el.querySelectorAll(".f-word .ch"), {
          yPercent: 0,
          duration: 1.5,
          stagger: 0.09,
          ease: "expo.out",
        });
      },
      { threshold: 0.05 },
    );
    if (word) io.observe(word);

    return () => {
      io.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <footer className="footer" ref={root}>
      {/* ridgelines that continue the waitlist landscape */}
      <svg className="ridge r1" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden>
        <path d="M0 70 C120 20 240 20 360 55 C480 90 560 30 700 28 C840 26 900 80 1040 70 C1180 60 1300 10 1440 40 L1440 120 L0 120Z" fill="#334227" />
      </svg>
      <svg className="ridge r2" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden>
        <path d="M0 90 C140 50 260 70 400 85 C540 100 620 40 760 48 C900 56 980 100 1120 88 C1260 76 1360 50 1440 70 L1440 120 L0 120Z" fill="#252e20" />
      </svg>

      {/* fireflies */}
      <div className="flies" aria-hidden>
        {FLIES.map((f, i) => (
          <span
            key={i}
            style={
              {
                left: f.left,
                top: f.top,
                width: f.size,
                height: f.size,
                animationDuration: `${f.dur}s`,
                animationDelay: `${f.delay}s`,
                "--dx": `${f.dx}px`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="wrap footer-body">
        <div className="footer-top">
          <div className="footer-brand">
            <p className="tagline">UNOPAY — Money that feels invisible.</p>
          </div>
          {COLS.map(([title, links]) => (
            <div className="footer-col" key={title}>
              <h4>{title}</h4>
              {links.map(([l, href]) => (
                <a key={l} href={href}>
                  {l}
                </a>
              ))}
            </div>
          ))}
        </div>

        <hr />
        <p className="disclaimer">
          UNOPAY is a financial technology company, not a bank. Banking services and deposit
          products are provided by [Licensed Bank Partner]. Eligibility, fees, and terms apply.
          This website is for informational purposes only and does not constitute financial advice.
        </p>
        <hr />

        <div className="footer-bottom">
          <p className="copy">© 2026 UNOPAY. All rights reserved.</p>
          <div className="socials">
            {SOCIALS.map(([name, file]) => (
              <a key={name} href="#" aria-label={name}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/assets/ui/${file}`} alt="" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* giant wordmark, cropped by the bottom edge */}
      <div className="f-word" aria-hidden>
        {"UNOPAY".split("").map((c, i) => (
          <span className="mk" key={i}>
            <span className="ch">{c}</span>
          </span>
        ))}
      </div>
    </footer>
  );
}
