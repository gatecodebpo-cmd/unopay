"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { DESKTOP, MOBILE, pinStory } from "@/lib/story";

const ITEMS = [
  ["sec-encryption.svg", "256-bit encryption for data in transit and at rest"],
  ["sec-2fa.svg", "Two-factor authentication on every login"],
  ["sec-freeze.svg", "Freeze or unfreeze your card in one tap"],
  ["sec-fraud.svg", "Fraud monitoring, reviewed 24/7"],
] as const;

export default function Security() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = root.current!;
    const mm = gsap.matchMedia();

    mm.add(DESKTOP, () => {
      const cards = gsap.utils.toArray<HTMLElement>(".sg", el);
      const STEP = 1.1;
      const T0 = 1.2;
      const starts = cards.map((_, i) => T0 + i * STEP);
      let last = -2;
      const sync = (t: number) => {
        let active = -1;
        starts.forEach((s, i) => {
          if (t >= s && t < s + STEP) active = i;
        });
        if (active === last) return;
        last = active;
        cards.forEach((c, i) => {
          c.classList.toggle("is-active", i === active);
          c.classList.toggle("dim", active !== -1 && i !== active && t >= starts[i]);
        });
      };

      const { tl, undo } = pinStory(el, el.querySelector<HTMLElement>(".wrap")!, 2.4, {
        onUpdate: () => sync(tl.time()),
      });
      tl.from(".security-intro > *", { opacity: 0, y: 36, stagger: 0.14, duration: 0.9 }, 0);
      cards.forEach((c, i) => {
        const dir = i % 2 === 0 ? -1 : 1;
        tl.from(
          c,
          { opacity: 0, x: dir * 120, y: 70, rotate: dir * 5, scale: 0.9, duration: 1 },
          starts[i],
        );
        tl.from(c.querySelector(".badge"), { scale: 0, rotate: -90, duration: 0.8, ease: "back.out(2.2)" }, starts[i] + 0.3);
      });
      tl.to({}, { duration: 1 });

      return () => {
        undo();
        gsap.set(cards, { clearProps: "all" });
        cards.forEach((c) => c.classList.remove("is-active", "dim"));
      };
    });

    mm.add(MOBILE, () => {
      const trigger = { trigger: ".security-grid", start: "top 80%" };
      gsap.from(".security-intro > *", { opacity: 0, y: 30, duration: 0.9, stagger: 0.12, ease: "power3.out", scrollTrigger: trigger });
      gsap.from(".sg", { opacity: 0, y: 50, scale: 0.95, duration: 0.9, stagger: 0.12, ease: "power3.out", scrollTrigger: trigger });
    }, el);

    return () => mm.revert();
  }, []);

  return (
    <section className="security" id="security" ref={root}>
      <div className="wrap">
        <div className="security-grid">
          <div className="security-intro">
            <span className="pill">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/ui/olive-dot.svg" alt="" />
              Security
            </span>
            <h2 className="section-title">Your money, protected</h2>
            <p className="d">
              Your account is protected with bank-grade encryption, two-factor authentication, and
              instant lock controls. Learn more about our security practices.
            </p>
            <a href="#" className="more">
              Learn more&nbsp; ↗
            </a>
          </div>
          <div className="safeguards">
            {ITEMS.map(([icon, label]) => (
              <div className="sg" key={label}>
                <div className="badge">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/assets/ui/${icon}`} alt="" />
                </div>
                <p>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
