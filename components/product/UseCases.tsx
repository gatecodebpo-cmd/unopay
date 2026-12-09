"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { DESKTOP } from "@/lib/story";
import { Eyebrow, Title } from "./ui";

type Chapter = {
  name: string;
  line: string;
  problem: string;
  solution: string;
  steps: [string, string][];
};

const CHAPTERS: Chapter[] = [
  {
    name: "Marketplace",
    line: "Keep collections, refunds and vendor settlements connected to the order lifecycle.",
    problem: "Incoming customer payments and seller settlements live in separate tools. Your team is left matching references by hand.",
    solution: "Use virtual accounts or UPI to identify receipts, then send seller payouts with a shared order reference.",
    steps: [
      ["Buyer pays", "Assign payment details and attach the customer or order reference."],
      ["Match the order", "Map the incoming funds event to the order in your ledger."],
      ["Settle the seller", "Create the seller payout and track its final status."],
    ],
  },
  {
    name: "Lending",
    line: "Keep payment operations traceable. Lending decisions and regulatory obligations remain with your business.",
    problem: "Disbursements and repayments need a clear trail. Ambiguous recipient details and unmatched receipts create operational work.",
    solution: "Verify bank details, send eligible disbursements and map repayment virtual accounts to each borrower reference.",
    steps: [
      ["Verify borrower", "Check the bank details for an approved borrower reference."],
      ["Disburse funds", "Send the eligible payout and retain the payment ID and status."],
      ["Match repayment", "Use the assigned virtual account to reconcile each receipt."],
    ],
  },
  {
    name: "Collections",
    line: "Give your team a consistent view of matched, duplicate and unmatched incoming payments.",
    problem: "Shared bank details make it difficult to tell who paid. Receipts arrive before your ledger catches up.",
    solution: "Create customer-specific virtual accounts and process funds alerts using customer and payment references.",
    steps: [
      ["Assign account", "Create unique payment details for each customer reference."],
      ["Receive funds", "Process a funds alert for incoming UPI, NEFT, IMPS or RTGS."],
      ["Reconcile ledger", "Match receipts and flag duplicates or exceptions for review."],
    ],
  },
  {
    name: "Online Gaming",
    line: "Keep payment state separate from game state. Eligibility, user verification and responsible-use controls need business review.",
    problem: "Eligible platforms need to connect player payments and withdrawals without losing transaction context.",
    solution: "Use UPI or virtual accounts for collections and payouts for approved withdrawal flows, subject to onboarding and applicable requirements.",
    steps: [
      ["Identify payment", "Associate the collection event with a verified player reference."],
      ["Review withdrawal", "Apply eligibility, approval and responsible-use controls in your product."],
      ["Send and track", "Create an approved payout and reflect its confirmed status."],
    ],
  },
];

export default function UseCases() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (prefersReducedMotion()) return;
    const mm = gsap.matchMedia();

    // Normal page scroll (no pinning). The accordion is driven by the scrollbar itself:
    // as the section travels up the screen, chapters open and fold in order, scrubbed and reversible.
    mm.add(DESKTOP, () => {
      const chapters = gsap.utils.toArray<HTMLElement>(".uc-ch", el);
      const bodies = chapters.map((c) => c.querySelector<HTMLElement>(".uc-body")!);
      const list = el.querySelector<HTMLElement>(".uc-list")!;
      const inner = (i: number) => gsap.utils.toArray<HTMLElement>(".uc-fade", bodies[i]);

      // keep the section's height constant (tallest open state) so scroll positions never shift
      gsap.set(bodies, { height: "auto", opacity: 1 });
      list.style.minHeight = "0px";
      const all = list.offsetHeight;
      const hs = bodies.map((b) => b.offsetHeight);
      list.style.minHeight = `${all - hs.reduce((x, y) => x + y, 0) + Math.max(...hs)}px`;
      gsap.set(bodies, { height: 0, opacity: 0 });
      chapters.forEach((c) => c.classList.remove("open"));

      // one chapter open at a time, chosen by where the scroll is. Anchors are measured from the
      // all-folded layout, so the chosen chapter's header always lands ~30% down the screen with
      // its whole body visible, and nothing can stay open "by hold".
      // Chapter i is chosen by scroll distance (STEP px each, independent of layout), and the
      // accordion only ever advances ONE chapter at a time, so a fast wheel can't skip one.
      const STEP = 110;
      let anchors: number[] = [];
      const measure = () => {
        const top = list.getBoundingClientRect().top + window.scrollY;
        const line = window.innerHeight * 0.38;
        anchors = chapters.map((_, i) => top - line + i * STEP);
      };
      let cur = -2, target = -1, timer = 0;
      const show = (idx: number) => {
        cur = idx;
        chapters.forEach((c, k) => c.classList.toggle("open", k === idx));
        bodies.forEach((b, k) => {
          if (k === idx) {
            gsap.to(b, { height: "auto", opacity: 1, duration: 1.2, ease: "power3.inOut", overwrite: true });
            gsap.fromTo(inner(k), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.09, ease: "power3.out", delay: 0.3, overwrite: true });
          } else {
            gsap.to(b, { height: 0, opacity: 0, duration: 1.0, ease: "power3.inOut", overwrite: true });
          }
        });
      };
      const advance = () => {
        timer = 0;
        if (cur === target) return;
        show(target < cur ? Math.max(target, cur - 1) : Math.min(target, Math.max(cur, -1) + 1));
        if (cur !== target) timer = window.setTimeout(advance, 900);
      };
      measure();
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        onRefresh: measure,
        onUpdate: () => {
          const y = window.scrollY;
          let idx = -1;
          anchors.forEach((a, i) => { if (y >= a) idx = i; });
          target = idx;
          if (!timer) advance();
        },
      });
      const tl = { scrollTrigger: st, kill: () => {} };


      return () => {
        window.clearTimeout(timer);
        tl.scrollTrigger?.kill();
        tl.kill();
        list.style.minHeight = "";
        gsap.set(bodies, { clearProps: "height,opacity" });
        gsap.set(el.querySelectorAll(".uc-fade"), { clearProps: "all" });
        chapters.forEach((c) => c.classList.add("open"));
      };
    }, el);

    return () => mm.revert();
  }, []);

  return (
    <section className="pp-sec bg-flow uc" id="stacks" ref={root}>
      <div className="wrap">
        <div className="uc-mast">
          <Eyebrow>THE STACKS / 01–04</Eyebrow>
          <Title a="Choose a use" b="case." />
        </div>
        <div className="uc-window"><div className="uc-list">
          {CHAPTERS.map((c, i) => (
            <article className="uc-ch open" key={c.name}>
              <header className="uc-head">
                <span className="uc-n">{`0${i + 1}`}</span>
                <h3>{c.name}</h3>
                <p>{c.line}</p>
              </header>
              <div className="uc-body">
                <div className="uc-grid">
                  <div className="uc-img uc-fade">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/assets/ui/study-marketplace.png" alt="" />
                  </div>
                  <div className="uc-right">
                    <div className="uc-two">
                      <div className="uc-card uc-fade">
                        <h4>The problem</h4>
                        <p>{c.problem}</p>
                      </div>
                      <div className="uc-card sol uc-fade">
                        <h4>The connected solution</h4>
                        <p>{c.solution}</p>
                      </div>
                    </div>
                    <div className="uc-steps">
                      {c.steps.map(([t, b], k) => (
                        <div className="uc-card step uc-fade" key={t}>
                          <span className="n">{`0${k + 1}`}</span>
                          <h4>{t}</h4>
                          <p>{b}</p>
                          {k < 2 && <span className="arrow" aria-hidden>→</span>}
                        </div>
                      ))}
                    </div>
                    <div className="uc-actions uc-fade">
                      <Link href="/#waitlist" className="btn btn-primary">Get Started</Link>
                      <Link href="/#faq" className="btn pp-ghost">{`Discuss ${c.name.toLowerCase()}`}</Link>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div></div>
      </div>
    </section>
  );
}
