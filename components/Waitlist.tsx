"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { DESKTOP, MOBILE, pinStory } from "@/lib/story";

const LINES = ["Built for people who value", "clarity over noise."];
const BIRDS = [
  { w: 22, top: 0.18, dur: 19, delay: 0.5, amp: 28 },
  { w: 15, top: 0.3, dur: 24, delay: 4, amp: 18 },
  { w: 26, top: 0.12, dur: 21, delay: 9, amp: 34 },
  { w: 12, top: 0.42, dur: 27, delay: 2, amp: 14 },
  { w: 18, top: 0.24, dur: 17, delay: 13, amp: 22 },
];

export default function Waitlist() {
  const root = useRef<HTMLElement>(null);
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState<{ t: string; err?: boolean } | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = root.current!;
    const mm = gsap.matchMedia();

    mm.add(DESKTOP, () => {
      const { tl, undo } = pinStory(el, el.querySelector<HTMLElement>(".wrap")!, 2.2);
      // hills slide up into the valley while the headline is written by scrolling
      tl.from(".waitlist-bg", { yPercent: 40, opacity: 0, duration: 2, ease: "power2.out" }, 0)
        .from(".waitlist-bg img", { scale: 1.3, duration: 3, ease: "power1.out" }, 0)
        .from(".waitlist .pill-wrap", { opacity: 0, y: 24, duration: 0.7 }, 0.2)
        .from(".waitlist .ch", { opacity: 0, filter: "blur(10px)", y: 10, stagger: 0.03, duration: 0.4, ease: "power1.out" }, 0.5)
        .from(".waitlist-inner .d", { opacity: 0, y: 26, duration: 0.8 }, 1.7)
        .from(".wl-form", { opacity: 0, y: 34, scale: 0.96, duration: 0.9 }, 2.1)
        .from(".wl-legal", { opacity: 0, y: 20, duration: 0.7 }, 2.5)
        .to({}, { duration: 0.8 });
      return () => undo();
    });

    mm.add(MOBILE, () => {
      const trigger = { trigger: ".waitlist-inner", start: "top 80%", once: true };
      gsap.from(".waitlist .pill-wrap", { opacity: 0, y: 20, duration: 0.8, ease: "power3.out", scrollTrigger: trigger });
      gsap.from(".waitlist .ch", { opacity: 0, filter: "blur(8px)", duration: 0.35, stagger: 0.03, ease: "power1.out", delay: 0.3, scrollTrigger: trigger });
      gsap.from(".waitlist-inner .d, .wl-form, .wl-legal", { opacity: 0, y: 24, duration: 0.9, stagger: 0.15, delay: 1.4, ease: "power3.out", scrollTrigger: trigger });
    }, el);

    // birds drift across the valley (always on, independent of scroll)
    const ctx = gsap.context(() => {
      const w = window.innerWidth;
      const h = el.clientHeight || 590;
      el.querySelectorAll<HTMLElement>(".bird").forEach((b, i) => {
        const cfg = BIRDS[i];
        const y0 = 220 + cfg.top * (h - 220);
        gsap.set(b, { x: -80, y: y0, opacity: 0 });
        gsap
          .timeline({ repeat: -1, delay: cfg.delay })
          .to(b, { opacity: 0.75, duration: 1.5, ease: "none" }, 0)
          .to(b, { x: w + 80, duration: cfg.dur, ease: "none" }, 0)
          .to(
            b,
            {
              keyframes: [
                { y: y0 - cfg.amp, duration: cfg.dur / 4, ease: "sine.inOut" },
                { y: y0 + cfg.amp * 0.6, duration: cfg.dur / 4, ease: "sine.inOut" },
                { y: y0 - cfg.amp * 0.8, duration: cfg.dur / 4, ease: "sine.inOut" },
                { y: y0, duration: cfg.dur / 4, ease: "sine.inOut" },
              ],
            },
            0,
          )
          .to(b, { opacity: 0, duration: 1.5, ease: "none" }, cfg.dur - 1.5);
        gsap.to(b.querySelectorAll(".wing"), {
          scaleY: 0.35,
          transformOrigin: "50% 100%",
          duration: 0.28 + i * 0.03,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      });
    }, el);
    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMsg({ t: "Please enter a valid email address.", err: true });
      gsap.fromTo(".wl-input", { x: -8 }, { x: 0, duration: 0.6, ease: "elastic.out(1,0.3)" });
      return;
    }
    setMsg({ t: "You're on the list. We'll be in touch soon." });
    setEmail("");
  };

  return (
    <section className="waitlist" id="waitlist" ref={root}>
      <div className="waitlist-bg" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/ui/landscape.png" alt="" />
        <div className="waitlist-fade" />
      </div>

      <div className="birds" aria-hidden>
        {BIRDS.map((b, i) => (
          <div className="bird" key={i} style={{ width: b.w }}>
            <svg viewBox="0 0 40 20" fill="currentColor">
              <path className="wing" d="M20 14 C14 4 6 2 0 6 C8 6 14 9 20 14Z" />
              <path className="wing" d="M20 14 C26 4 34 2 40 6 C32 6 26 9 20 14Z" />
            </svg>
          </div>
        ))}
      </div>

      <div className="wrap waitlist-inner">
        <div className="pill-wrap">
          <span className="pill">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/ui/olive-dot.svg" alt="" />
            Early access
          </span>
        </div>
        <h2 className="section-title" aria-label={LINES.join(" ")}>
          {LINES.map((line) => (
            <span key={line} style={{ display: "block" }} aria-hidden>
              {line.split("").map((c, i) => (
                <span className="ch" key={i}>
                  {c}
                </span>
              ))}
            </span>
          ))}
        </h2>
        <p className="d">
          Join the waitlist for early access to a calmer, privacy-first way to bank. No spam,
          unsubscribe anytime.
        </p>
        <form className="wl-form" onSubmit={submit} noValidate>
          <label htmlFor="wl-email">Email address</label>
          <div className="wl-row">
            <input
              id="wl-email"
              className="wl-input"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
            <button type="submit" className="btn btn-primary">
              Join waitlist
            </button>
          </div>
          <p className={`wl-msg${msg?.err ? " err" : ""}`} role="status">
            {msg?.t}
          </p>
        </form>
        <p className="wl-legal">
          By joining, you agree to our <u>Privacy Policy</u> and to receive product updates. We
          never sell your data.
        </p>
      </div>
    </section>
  );
}
