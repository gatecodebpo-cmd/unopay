"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { DESKTOP, MOBILE, pinStory } from "@/lib/story";

const QUOTE = "For the first time, my banking app feels quiet. No pressure. No noise.";
const R = 93;
const C = 2 * Math.PI * R;
const SCORE = 87;

export default function CalmScore() {
  const root = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLSpanElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const arcRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const quote = quoteRef.current;
    const num = numRef.current;
    const arc = arcRef.current;
    if (!quote || !num || !arc) return;

    if (prefersReducedMotion()) {
      quote.textContent = QUOTE;
      num.textContent = String(SCORE);
      arc.style.strokeDashoffset = String(C * (1 - SCORE / 100));
      return;
    }

    const el = root.current!;
    const mm = gsap.matchMedia();

    mm.add(DESKTOP, () => {
      quote.textContent = "";
      num.textContent = "0";
      gsap.set(arc, { strokeDashoffset: C });

      const { tl, undo } = pinStory(el, el.querySelector<HTMLElement>(".wrap")!, 3);
      const t = { n: 0 };
      const s = { v: 0 };

      // 1 — the two cards arrive completely blank
      tl.from(".testimonial", { opacity: 0, x: -160, rotate: -3, duration: 1.2 }, 0)
        .from(".score-card", { opacity: 0, x: 160, rotate: 3, duration: 1.2 }, 0.1)
        // 2 — once they have landed, their content appears
        .from(".testimonial .q, .testimonial .who, .testimonial .who-note", { opacity: 0, y: 18, stagger: 0.1, duration: 0.7 }, 1.35)
        .from(".score-card .explain > *", { opacity: 0, y: 24, stagger: 0.12, duration: 0.8 }, 1.35)
        .fromTo(".ring", { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.9, ease: "back.out(1.6)" }, 1.7)
        .from(".score-example .cap", { opacity: 0, y: 10, duration: 0.6 }, 2.2)
        .fromTo(".caret", { visibility: "hidden" }, { visibility: "visible", duration: 0.01 }, 1.9)
        // 3 — then the animation plays: quote is typed, ring fills, number counts
        .to(
          t,
          {
            n: QUOTE.length,
            duration: 2.6,
            ease: "none",
            onUpdate: () => {
              quote.textContent = QUOTE.slice(0, Math.round(t.n));
            },
          },
          1.9,
        )
        .to(
          s,
          {
            v: SCORE,
            duration: 2.6,
            ease: "power2.out",
            onUpdate: () => {
              num.textContent = String(Math.round(s.v));
              arc.style.strokeDashoffset = String(C * (1 - s.v / 100));
            },
          },
          2.3,
        )
        .to({}, { duration: 0.8 }); // rest

      return () => {
        undo();
        gsap.set(".testimonial, .score-card", { clearProps: "all" });
      };
    });

    mm.add(MOBILE, () => {
      quote.textContent = "";
      num.textContent = "0";
      gsap.set(arc, { strokeDashoffset: C });

      gsap.from(".testimonial, .score-card", {
        opacity: 0,
        y: 60,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: { trigger: ".calm-split", start: "top 85%" },
      });
      const t = { n: 0 };
      gsap.to(t, {
        n: QUOTE.length,
        duration: 3,
        ease: "none",
        scrollTrigger: { trigger: ".calm-split", start: "top 70%", once: true },
        onUpdate: () => {
          quote.textContent = QUOTE.slice(0, Math.round(t.n));
        },
      });
      const s = { v: 0 };
      gsap.to(s, {
        v: SCORE,
        duration: 2.4,
        ease: "power3.out",
        scrollTrigger: { trigger: ".score-card", start: "top 75%", once: true },
        onUpdate: () => {
          num.textContent = String(Math.round(s.v));
          arc.style.strokeDashoffset = String(C * (1 - s.v / 100));
        },
      });
    }, el);

    const ctx = { revert: () => mm.revert() };
    return () => ctx.revert();
  }, []);

  return (
    <section className="calm" id="calm" ref={root}>
      <div className="wrap">
        <div className="calm-split">
          <div className="testimonial">
            <p className="q">“</p>
            <p className="quote">
              <span ref={quoteRef}>{QUOTE}</span>
              <span className="caret" aria-hidden />
            </p>
            <div>
              <p className="who">Early tester, UNOPAY waitlist.</p>
              <p className="who-note">
                Testimonial placeholder. Replace with verified customer feedback.
              </p>
            </div>
          </div>

          <div className="score-card">
            <div className="explain">
              <p className="eyebrow">MONTHLY OVERVIEW</p>
              <p className="title">Your calm score</p>
              <p className="desc">
                A simple view of your month: income, spending, and savings progress in one number.
              </p>
              <p className="foot">
                Example shown. This is an informational tool, not financial advice.
              </p>
            </div>
            <div className="score-example">
              <div className="ring">
                <svg width="210" height="210" viewBox="0 0 210 210" fill="none" aria-hidden>
                  <circle cx="105" cy="105" r={R} stroke="#E7E9D8" strokeWidth="11" />
                  <circle
                    ref={arcRef}
                    cx="105"
                    cy="105"
                    r={R}
                    stroke="#7A8B4F"
                    strokeWidth="11"
                    strokeLinecap="round"
                    strokeDasharray={C}
                    strokeDashoffset={C * (1 - SCORE / 100)}
                    transform="rotate(-90 105 105)"
                  />
                </svg>
                <div className="center">
                  <span className="num" ref={numRef}>
                    {SCORE}
                  </span>
                  <span className="lbl">Calm score</span>
                </div>
              </div>
              <p className="cap">Example</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
