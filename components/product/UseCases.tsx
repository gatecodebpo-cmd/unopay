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

    // Normal page scroll (no pinning): each chapter opens as its row reaches the reading line,
    // the previous one folds away, and scrolling back up reverses it.
    mm.add(DESKTOP, () => {
      const chapters = gsap.utils.toArray<HTMLElement>(".uc-ch", el);
      const bodies = chapters.map((c) => c.querySelector<HTMLElement>(".uc-body")!);
      const inner = (i: number) => gsap.utils.toArray<HTMLElement>(".uc-fade", bodies[i]);

      gsap.set(bodies, { height: 0, opacity: 0 });
      chapters.forEach((c) => c.classList.remove("open"));

      let current = -1;
      let target = -1;
      let busy = false;
      const show = (i: number) => {
        current = i;
        chapters.forEach((c, k) => c.classList.toggle("open", k === i));
        bodies.forEach((b, k) => {
          if (k === i) {
            gsap.to(b, { height: "auto", opacity: 1, duration: 0.9, ease: "power3.inOut", overwrite: true });
            gsap.fromTo(inner(k), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, delay: 0.25, ease: "power3.out", overwrite: true });
          } else {
            gsap.to(b, { height: 0, opacity: 0, duration: 0.8, ease: "power3.inOut", overwrite: true });
          }
        });
      };
      // chapters are opened strictly in order: the next one waits until the current one has finished
      const advance = () => {
        if (busy || current === target) return;
        busy = true;
        show(current + Math.sign(target - current));
        gsap.delayedCall(1.15, () => {
          busy = false;
          advance();
        });
      };
      const setTarget = (v: number) => {
        target = v;
        advance();
      };

      // progress is measured in scroll distance past the section start, so it never depends on layout
      const PER = () => window.innerHeight * 0.42;
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top 55%",
        end: "max",
        onUpdate: (self) => {
          const dist = window.scrollY - self.start;
          setTarget(dist < 0 ? -1 : Math.min(chapters.length - 1, Math.floor(dist / PER())));
        },
        onLeaveBack: () => setTarget(-1),
      });

      return () => {
        st.kill();
        gsap.killTweensOf(bodies);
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
