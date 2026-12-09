"use client";

import { Fragment, useEffect, useRef } from "react";
import Link from "next/link";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

const BIRDS = [
  { w: 22, top: 0.18, dur: 19, delay: 0.5, amp: 28 },
  { w: 15, top: 0.3, dur: 24, delay: 4, amp: 18 },
  { w: 26, top: 0.12, dur: 21, delay: 9, amp: 34 },
  { w: 12, top: 0.42, dur: 27, delay: 2, amp: 14 },
  { w: 18, top: 0.24, dur: 17, delay: 13, amp: 22 },
];

const words = (t: string, em: boolean) =>
  t.split(" ").map((w, wi) => (
    <Fragment key={`${em}${wi}`}>
      <span className="cw">
        {w.split("").map((c, i) => (
          <span className="ch" key={i}>{em ? <em>{c}</em> : c}</span>
        ))}
      </span>{" "}
    </Fragment>
  ));

/** Same closing band as the landing page: hills rise into the valley, the headline is written
 *  by the scroll, birds drift across. Scroll-linked (never pins) so the page keeps flowing. */
export default function Closing({
  a = "Big ideas deserve",
  b = "a better foundation.",
  sub = "Let's build your next financial experience, together.",
  secondaryHref = "/#faq",
  secondary,
}: { a?: string; b?: string; sub?: string; secondaryHref?: string; secondary?: string } = {}) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      if (!prefersReducedMotion()) {
        // birds drift across the valley, independent of scroll
        const w = window.innerWidth;
        const h = el.clientHeight || 590;
        el.querySelectorAll<HTMLElement>(".bird").forEach((bd, i) => {
          const cfg = BIRDS[i];
          const y0 = 220 + cfg.top * (h - 220);
          gsap.set(bd, { x: -80, y: y0, opacity: 0 });
          gsap
            .timeline({ repeat: -1, delay: cfg.delay })
            .to(bd, { opacity: 0.75, duration: 1.5, ease: "none" }, 0)
            .to(bd, { x: w + 80, duration: cfg.dur, ease: "none" }, 0)
            .to(bd, {
              keyframes: [
                { y: y0 - cfg.amp, duration: cfg.dur / 4, ease: "sine.inOut" },
                { y: y0 + cfg.amp * 0.6, duration: cfg.dur / 4, ease: "sine.inOut" },
                { y: y0 - cfg.amp * 0.8, duration: cfg.dur / 4, ease: "sine.inOut" },
                { y: y0, duration: cfg.dur / 4, ease: "sine.inOut" },
              ],
            }, 0)
            .to(bd, { opacity: 0, duration: 1.5, ease: "none" }, cfg.dur - 1.5);
          gsap.to(bd.querySelectorAll(".wing"), {
            scaleY: 0.35, transformOrigin: "50% 100%", duration: 0.28 + i * 0.03, ease: "sine.inOut", repeat: -1, yoyo: true,
          });
        });

        // hills slide up, the headline is written by scrolling (same beats as the landing page, no pin)
        gsap.timeline({ scrollTrigger: { trigger: el, start: "top 88%", end: "top 12%", scrub: 1 } })
          .from(".waitlist-bg", { yPercent: 40, opacity: 0, duration: 2, ease: "power2.out" }, 0)
          .from(".waitlist-bg img", { scale: 1.3, duration: 3, ease: "power1.out" }, 0)
          .from(".waitlist .ch", { opacity: 0, filter: "blur(10px)", y: 10, stagger: 0.03, duration: 0.4, ease: "power1.out" }, 0.5)
          .from(".waitlist-inner .d", { opacity: 0, y: 26, duration: 0.8 }, 1.7)
          .from(".cl-actions", { opacity: 0, y: 30, scale: 0.96, duration: 0.9 }, 2.1)
          .to({}, { duration: 0.6 });
      }
    }, el);
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => { window.clearTimeout(t); ctx.revert(); };
  }, []);

  return (
    <section className="waitlist closing" ref={root}>
      <div className="waitlist-bg" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/ui/landscape.png" alt="" />
        <div className="waitlist-fade" />
      </div>

      <div className="birds" aria-hidden>
        {BIRDS.map((bd, i) => (
          <div className="bird" key={i} style={{ width: bd.w }}>
            <svg viewBox="0 0 40 20" fill="currentColor">
              <path className="wing" d="M20 14 C14 4 6 2 0 6 C8 6 14 9 20 14Z" />
              <path className="wing" d="M20 14 C26 4 34 2 40 6 C32 6 26 9 20 14Z" />
            </svg>
          </div>
        ))}
      </div>

      <div className="wrap waitlist-inner">
        <h2 className="section-title" aria-label={`${a} ${b}`}>
          <span aria-hidden>{words(a, false)}{words(b, true)}</span>
        </h2>
        <p className="d">{sub}</p>
        <div className="pp-actions center cl-actions">
          <Link href="/#waitlist" className="btn btn-primary">Get Started</Link>
          <Link href={secondaryHref} className="btn pp-ghost">{secondary ?? <>Or explore the documentation<span className="btn-arrow" aria-hidden>↗</span></>}</Link>
        </div>
      </div>
    </section>
  );
}
