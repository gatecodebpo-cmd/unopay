"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { DESKTOP, MOBILE, pinStory } from "@/lib/story";

const STAGES = [
  { key: "Spend", text: "A clear view of everyday spending." },
  { key: "Send", text: "Move money with clear timing." },
  { key: "Save", text: "Build savings at your own pace." },
] as const;

type Card = {
  icon: string;
  title: string;
  body: string;
  wide?: boolean;
  link?: string;
};

const CARDS: Card[] = [
  {
    icon: "icon-spending.svg",
    title: "Smart spending overview",
    body: "See where your money goes each week, grouped by category, without setting up complicated budgets.",
  },
  {
    icon: "icon-transfers.svg",
    title: "Instant transfers",
    body: "Send money to friends or pay bills from your account. Transfer timing depends on the transfer type and is shown before you confirm.",
  },
  {
    icon: "icon-savings.svg",
    title: "Automatic savings goals",
    body: "Set a goal, choose an amount, and UNOPAY moves funds on the schedule you pick. Pause or withdraw anytime.",
  },
  {
    icon: "icon-fees.svg",
    title: "Zero hidden fees",
    body: "Every fee is listed before you pay it. View the full fee schedule.",
    wide: true,
    link: "View fee schedule  ↗",
  },
  {
    icon: "icon-alerts.svg",
    title: "Alerts you control",
    body: "Choose which notifications you receive. We don't send marketing pressure disguised as account alerts.",
    wide: true,
  },
];

/** Little animated visual that lives at the foot of each card. */
function Viz({ i }: { i: number }) {
  switch (i) {
    case 0:
      return (
        <div className="viz">
          <div className="bars" aria-hidden>
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <span className="viz-tag">Food · Home · Travel</span>
        </div>
      );
    case 1:
      return (
        <div className="viz" aria-hidden>
          <div className="xfer">
            <span className="node">A</span>
            <span className="line" />
            <span className="pkt" />
            <span className="node">B</span>
          </div>
        </div>
      );
    case 2:
      return (
        <div className="viz" aria-hidden>
          <div className="goal">
            <div className="row">
              <span>Holiday fund</span>
              <span>72%</span>
            </div>
            <div className="track">
              <span className="fill" />
            </div>
          </div>
        </div>
      );
    case 3:
      return (
        <div className="viz" aria-hidden>
          <div className="chips">
            <span className="chip">
              Monthly fee <b>$0</b>
            </span>
            <span className="chip">
              <s>Hidden fees</s> <b>none</b>
            </span>
            <span className="chip">
              Listed up front <b>✓</b>
            </span>
          </div>
        </div>
      );
    default:
      return (
        <div className="viz" aria-hidden>
          <div className="toggles">
            <span className="tgl on">
              <span className="sw" />
              Payments
            </span>
            <span className="tgl on">
              <span className="sw" />
              Security
            </span>
            <span className="tgl">
              <span className="sw" />
              Promos
            </span>
          </div>
        </div>
      );
  }
}

export default function Features() {
  const root = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLParagraphElement>(null);
  const [stage, setStage] = useState(0);
  const [step, setStep] = useState(-1);
  const first = useRef(true);
  const story = useRef<{ st?: ScrollTrigger; starts: number[]; total: number }>({
    starts: [],
    total: 1,
  });

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = prefersReducedMotion();
    if (reduce) {
      el.querySelectorAll(".fcard").forEach((c) => c.classList.add("seen"));
      return;
    }

    el.classList.add("js-viz");
    const mm = gsap.matchMedia();

    // ---------------------------------------------------------------
    // Desktop: pinned, scroll-scrubbed story
    // ---------------------------------------------------------------
    mm.add(DESKTOP, () => {
      const cards = gsap.utils.toArray<HTMLElement>(".fcard", el);
      const enter = [
        { x: -140, y: 90, r: -7 },
        { x: 0, y: 150, r: 4 },
        { x: 140, y: 90, r: 7 },
        { x: -110, y: 130, r: -4 },
        { x: 110, y: 130, r: 4 },
      ];
      const STEP = 1.5;
      const T0 = 1.3;
      const starts = cards.map((_, i) => T0 + i * STEP);
      const total = starts[starts.length - 1] + STEP + 1.2;
      story.current.starts = starts;
      story.current.total = total;

      gsap.set(cards, { opacity: 0 });
      gsap.set(".features .pill-wrap", { opacity: 0, y: 20 });
      gsap.set(".features-head .mask > span", { yPercent: 115 });
      gsap.set(".stages > *", { opacity: 0, y: 18 });

      let lastActive = -2;
      const sync = (t: number) => {
        let active = -1;
        starts.forEach((s, i) => {
          if (t >= s && t < s + STEP) active = i;
        });
        const lastSeen = starts.filter((s) => t >= s + 0.25).length - 1;
        if (active !== lastActive) {
          lastActive = active;
          cards.forEach((c, i) => {
            c.classList.toggle("is-active", i === active);
            c.classList.toggle("dim", active !== -1 && i !== active && t >= starts[i]);
            c.classList.toggle("seen", i <= lastSeen);
          });
          setStep(active === -1 ? (t >= starts[0] ? cards.length : -1) : active);
        } else {
          cards.forEach((c, i) => c.classList.toggle("seen", i <= lastSeen));
        }
        setStage(t < starts[1] ? 0 : t < starts[2] ? 1 : 2);
      };

      const wrapEl = el.querySelector<HTMLElement>(".wrap")!;
      const { tl, st, undo } = pinStory(el, wrapEl, 5, { onUpdate: () => sync(tl.time()) });
      story.current.st = st;

      tl.to(".features .pill-wrap", { opacity: 1, y: 0, duration: 0.6 }, 0)
        .to(".features-head .mask > span", { yPercent: 0, duration: 0.9, stagger: 0.12, ease: "power4.out" }, 0.05)
        .to(".stages > *", { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 }, 0.35);

      cards.forEach((c, i) => {
        const e = enter[i];
        tl.fromTo(
          c,
          { opacity: 0, x: e.x, y: e.y, rotate: e.r, scale: 0.86 },
          { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1, duration: 1.15, ease: "power3.out" },
          starts[i],
        );
      });
      // hold so the finished grid rests before the pin releases
      tl.to({}, { duration: 0.01 }, total - 0.01);

      return () => {
        undo();
        gsap.set(cards, { clearProps: "all" });
      };
    });

    // ---------------------------------------------------------------
    // Small screens: classic reveal on enter
    // ---------------------------------------------------------------
    mm.add(MOBILE, () => {
      gsap.from(".features .pill-wrap", {
        opacity: 0,
        y: 20,
        duration: 0.8,
        scrollTrigger: { trigger: ".features-head", start: "top 85%" },
      });
      gsap.from(".features-head .mask > span", {
        yPercent: 115,
        duration: 1,
        stagger: 0.12,
        ease: "power4.out",
        scrollTrigger: { trigger: ".features-head", start: "top 83%" },
      });
      gsap.utils.toArray<HTMLElement>(".fcard", el).forEach((c, i) => {
        gsap.from(c, {
          opacity: 0,
          y: 60,
          scale: 0.95,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: c,
            start: "top 88%",
            onEnter: () => {
              c.classList.add("seen");
              c.classList.add("is-active");
              setStep(i);
              if (i < 3) setStage(i);
              window.setTimeout(() => c.classList.remove("is-active"), 2600);
            },
          },
        });
      });
    });

    return () => {
      mm.revert();
      el.classList.remove("js-viz", "pinned");
    };
  }, []);

  // stage text slides along its motion track
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!trackRef.current) return;
    gsap.fromTo(
      trackRef.current,
      { x: 24, opacity: 0, filter: "blur(4px)" },
      { x: 0, opacity: 1, filter: "blur(0px)", duration: 0.7, ease: "power3.out" },
    );
  }, [stage]);

  // clicking a stage tab scrolls the story to that card
  const goTo = (i: number) => {
    const { st, starts, total } = story.current;
    if (st && starts.length) {
      const y = st.start + (starts[i] + 0.9) / total * (st.end - st.start);
      window.scrollTo({ top: y, behavior: "smooth" });
    } else {
      setStage(i);
    }
  };

  return (
    <section className="features" id="features" ref={root}>
      <div className="story-rail" aria-hidden>
        {CARDS.map((_, i) => (
          <i key={i} className={step === i || (step === CARDS.length && i === CARDS.length - 1) ? "on" : ""} />
        ))}
      </div>
      <div className="wrap">
        <div className="features-head">
          <div className="heading">
            <div className="pill-wrap">
              <span className="pill">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/ui/olive-dot.svg" alt="" />
                Features
              </span>
            </div>
            <h2 className="section-title">
              <span className="mask">
                <span>Everything you need,</span>
              </span>
              <span className="mask">
                <span>nothing you don&apos;t</span>
              </span>
            </h2>
          </div>

          <div className="stages">
            <p className="eyebrow">{`THE EVERYDAY ESSENTIALS   /   0${stage + 1}`}</p>
            <div className="track">
              <p ref={trackRef}>{STAGES[stage].text}</p>
            </div>
            <div className="selector">
              {STAGES.map((s, i) => (
                <button
                  key={s.key}
                  className={`stage-btn${i === stage ? " active" : ""}`}
                  onClick={() => goTo(i)}
                >
                  {s.key}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="cards">
          {CARDS.map((c, i) => (
            <article key={c.title} className={`fcard${c.wide ? " wide" : ""}`}>
              <div className="top">
                <div className={`icon${i === 4 ? " bell" : ""}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/assets/ui/${c.icon}`} alt="" />
                </div>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="copy">
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </div>
              {c.link && (
                <a href="#" className="link">
                  {c.link}
                </a>
              )}
              <Viz i={i} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
