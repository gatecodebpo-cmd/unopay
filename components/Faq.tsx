"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

const FAQ = [
  [
    "What is UNOPAY?",
    "UNOPAY is a digital banking app that helps you spend, save, and send money with clear fees and a calm, simple interface.",
  ],
  [
    "Is UNOPAY a bank?",
    "UNOPAY is a financial technology company. Banking services are provided by [Licensed Bank Partner].",
  ],
  [
    "Is my money safe with UNOPAY?",
    "Your funds are held at [Licensed Bank Partner]. We use encryption, two-factor authentication, and fraud monitoring to protect your account. Insurance coverage depends on the partner bank's terms.",
  ],
  ["Are there any monthly fees?", "[Insert actual fee structure]. See the full fee schedule."],
  [
    "How long does it take to open an account?",
    "Most people finish signup in under 10 minutes. Identity verification may take additional time.",
  ],
  ["Can I use UNOPAY for business expenses?", "Yes, with a separate business space in the app."],
  [
    "How do I contact support?",
    "Reach our team at [support email] or through in-app chat. Hours: [insert hours].",
  ],
] as const;

export default function Faq() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(0);
  const mounted = useRef(false);

  useEffect(() => {
    const rows = root.current?.querySelectorAll<HTMLElement>(".acc-a");
    if (!rows) return;
    rows.forEach((a, i) => {
      const isOpen = open === i;
      if (!mounted.current) {
        gsap.set(a, { height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 });
        return;
      }
      gsap.to(a, {
        height: isOpen ? "auto" : 0,
        opacity: isOpen ? 1 : 0,
        duration: isOpen ? 0.7 : 0.5,
        ease: "power3.inOut",
        overwrite: true,
      });
    });
    mounted.current = true;
  }, [open]);

  // simple reveal on scroll — questions are opened by the visitor
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = root.current!;
    const ctx = gsap.context(() => {
      gsap.from(".faq-intro > *", {
        opacity: 0,
        y: 30,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".faq-grid", start: "top 80%" },
      });
      gsap.from(".acc-row", {
        opacity: 0,
        y: 28,
        duration: 0.8,
        stagger: 0.07,
        ease: "power3.out",
        scrollTrigger: { trigger: ".acc", start: "top 82%" },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section className="faq" id="faq" ref={root}>
      <div className="wrap">
        <div className="faq-grid">
          <div className="faq-intro">
            <span className="pill">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/ui/olive-dot.svg" alt="" />
              FAQ
            </span>
            <h2 className="section-title">
              Questions,
              <br />
              answered
            </h2>
          </div>
          <div className="acc">
            {FAQ.map(([q, a], i) => (
              <div className={`acc-row${open === i ? " open" : ""}`} key={q}>
                <button
                  className="acc-q"
                  aria-expanded={open === i}
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  <span>{q}</span>
                  <span className="acc-icon" />
                </button>
                <div className="acc-a">
                  <p>{a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
