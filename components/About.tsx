"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { DESKTOP, MOBILE, pinStory } from "@/lib/story";

const PRINCIPLES = [
  ["01", "Ultra-minimal design", "One screen for your balance, one for activity, one for goals."],
  [
    "02",
    "Built for founders and creators",
    "Separate spaces for personal and business money, with clean monthly statements.",
  ],
  [
    "03",
    "Clarity over pressure",
    "No upsell banners and no urgency tricks. Just the information you asked for.",
  ],
] as const;

const TX = [
  ["S", "Studio North", "Income", "+$1,250.00"],
  ["D", "Daylight Coffee", "Food & drink", "−$8.50"],
  ["↗", "Savings transfer", "Savings", "−$180.00"],
] as const;

export default function About() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = root.current!;
    const mm = gsap.matchMedia();

    mm.add(DESKTOP, () => {
      const { tl, undo } = pinStory(el, el.querySelector<HTMLElement>(".wrap")!, 4.2);

      // 1 — intro copy
      tl.from(".about-intro > *", { opacity: 0, y: 40, stagger: 0.16, duration: 1 }, 0)
        .from(".about-glow", { opacity: 0, scale: 0.6, duration: 2, ease: "power2.out" }, 0)
        // 2 — phones rise in, one after the other
        .from(".phone-slot.a", { y: 420, rotate: -26, opacity: 0, duration: 1.6, ease: "expo.out" }, 0.8)
        .from(".phone-slot.b", { y: 520, rotate: 28, opacity: 0, duration: 1.7, ease: "expo.out" }, 1.15)
        // 3 — the screens come alive
        .from(".lock-clock", { opacity: 0, y: 16, filter: "blur(8px)", duration: 0.9 }, 2.4)
        .from(".lock-word span", { opacity: 0, filter: "blur(10px)", y: 8, stagger: 0.09, duration: 0.8 }, 2.8)
        .from(".dash .status, .dash .bal", { opacity: 0, y: 14, stagger: 0.12, duration: 0.7 }, 2.7)
        .from(".balance-trend", { clipPath: "inset(0 100% 0 0)", duration: 1.4, ease: "power2.inOut" }, 3.0)
        .from(".dash .recent, .dash .tx, .dash .nav-mini", { opacity: 0, x: 18, stagger: 0.14, duration: 0.7 }, 3.3)
        // phones breathe apart while the principles are read
        .to(".phone-slot.a", { x: -34, y: -14, duration: 3.2, ease: "sine.inOut" }, 3.0)
        .to(".phone-slot.b", { x: 34, y: 14, duration: 3.2, ease: "sine.inOut" }, 3.0);

      // 4 — principles, one at a time
      gsap.utils.toArray<HTMLElement>(".principle", el).forEach((pr, i) => {
        const at = 4.2 + i * 1.0;
        tl.from(pr.querySelector(".hr"), { scaleX: 0, duration: 0.9, ease: "power3.inOut" }, at)
          .from(pr.querySelectorAll(".n, h3, p"), { opacity: 0, y: 22, stagger: 0.09, duration: 0.8 }, at + 0.1);
      });
      tl.to({}, { duration: 0.9 });

      return () => {
        undo();
        gsap.set(".phone-slot, .about-intro > *, .principle *, .about-glow", { clearProps: "all" });
      };
    });

    mm.add(MOBILE, () => {
      const trig = { trigger: ".about-grid", start: "top 80%" };
      gsap.from(".about-intro > *", { opacity: 0, y: 36, duration: 1, stagger: 0.14, ease: "power3.out", scrollTrigger: trig });
      gsap.from(".phone-slot.a", { y: 200, rotate: -14, opacity: 0, duration: 1.4, ease: "expo.out", scrollTrigger: trig });
      gsap.from(".phone-slot.b", { y: 260, rotate: 16, opacity: 0, duration: 1.5, delay: 0.15, ease: "expo.out", scrollTrigger: trig });
      gsap.utils.toArray<HTMLElement>(".principle", el).forEach((pr) => {
        gsap
          .timeline({ scrollTrigger: { trigger: pr, start: "top 90%" } })
          .from(pr.querySelector(".hr"), { scaleX: 0, duration: 1, ease: "power3.inOut" })
          .from(pr.querySelectorAll(".n, h3, p"), { opacity: 0, y: 18, duration: 0.8, stagger: 0.08, ease: "power3.out" }, 0.15);
      });
    }, el);

    return () => mm.revert();
  }, []);

  return (
    <section className="about" id="about" ref={root}>
      <div className="about-glow" aria-hidden />
      <div className="wrap">
        <div className="about-grid">
          <div className="about-intro">
            <span className="pill on-dark">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/ui/lime-dot.svg" alt="" />
              About UNOPAY
            </span>
            <h2>Banking that stays out of your way</h2>
            <p>
              Most banking apps are built to keep you checking them. UNOPAY is built to help you
              forget about money until you need to act. We keep the important controls in front of
              you and remove the rest.
            </p>
          </div>

          <div className="phones">
            <div className="phone-slot a">
              <div className="phone" style={{ transform: "rotate(-12deg)" }}>
                <div className="glass">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/assets/ui/landscape.png" alt="" />
                  <div className="dim" />
                </div>
                <div className="island" />
                <div className="home" />
                <div className="lock-clock">
                  <span className="d">Wednesday, May 13</span>
                  <span className="t">9:41</span>
                </div>
                <div className="lock-word">
                  {"UNOPAY".split("").map((c, i) => (
                    <span key={i}>{c}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="phone-slot b">
              <div className="phone" style={{ transform: "rotate(10deg)" }}>
                <div className="glass" />
                <div className="island" />
                <div className="home" />
                <div className="dash">
                  <div className="status">
                    <span className="w">UNOPAY</span>
                    <span className="p">PERSONAL</span>
                  </div>
                  <div className="bal">
                    <span className="l">Total balance</span>
                    <span className="v">$12,840.00</span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className="balance-trend"
                      src="/assets/ui/balance-trend.svg"
                      width={170}
                      height={43}
                      alt=""
                    />
                  </div>
                  <p className="recent">Recent activity</p>
                  {TX.map(([sym, name, cat, amt]) => (
                    <div className="tx" key={name}>
                      <span className="sym">{sym}</span>
                      <span className="det">
                        <b>{name}</b>
                        <i>{cat}</i>
                      </span>
                      <span className="amt">{amt}</span>
                    </div>
                  ))}
                  <div className="nav-mini">
                    <span className="on">Home</span>
                    <span>Activity</span>
                    <span>Goals</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="principles">
            {PRINCIPLES.map(([n, h, p]) => (
              <div className="principle" key={n}>
                <div className="hr" />
                <p className="n">{n}</p>
                <h3>{h}</h3>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
