"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { PriceTable } from "@/components/product/ui";

const TABS = ["Payouts", "Collections", "UPI"] as const;

/** Illustrative rates only; nothing here is a published price list. */
export default function PricingTabs() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Payouts");
  const panel = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const el = panel.current;
    if (!el) return;
    gsap.fromTo(Array.from(el.children), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: "power3.out", clearProps: "opacity,transform" });
    ScrollTrigger.refresh();
  }, [tab]);

  return (
    <div className="xp-tabs">
      <div className="xp-tabbar" role="tablist" data-reveal>
        {TABS.map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? "on" : ""} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </div>

      <div className="xp-panel" ref={panel} key={tab}>
        {tab === "Payouts" && (
          <>
            <PriceTable cols={3} head={["Amount/schedule", "IMPS", "UPI"]} rows={[
              ["Up to ₹1,000", "₹2.00 / transfer", "₹1.00 / transfer"],
              ["₹1,001–₹25,000", "₹4.00 / transfer", "₹1.00 / transfer"],
              ["₹25,001–₹2,00,000", "₹6.00 / transfer", "₹1.00 / eligible transfer"],
              ["Above ₹2,00,000 • eligible rails", "₹8.00 / eligible transfer", "Not available"],
            ]} />
            <h3 className="xp-h3">NEFT &amp; RTGS schedules</h3>
            <PriceTable cols={3} head={["Transfer rail", "Schedule", "Rate"]} rows={[
              ["NEFT", "In banking hours", "₹2.00 / transfer"],
              ["NEFT", "Outside banking hours", "₹2.00 / transfer"],
              ["RTGS", "In banking hours", "₹10.00 / transfer"],
              ["RTGS", "Outside banking hours", "₹10.00 / transfer"],
            ]} />
            <p className="xp-lead">Illustrative slab structure. Confirm eligible amount limits and banking-hour schedules during onboarding. Pricing fields are not availability guarantees.</p>
          </>
        )}
        {tab === "Collections" && (
          <>
            <PriceTable head={["Operation", "Rate"]} rows={[
              ["Create virtual account", "₹5.00 / account"],
              ["Collections to virtual account", "₹2.00 / collection"],
              ["Verify bank details", "₹1.50 / verification"],
            ]} />
            <p className="xp-lead">Operation-based pricing. Your commercial terms are confirmed before live access.</p>
          </>
        )}
        {tab === "UPI" && (
          <>
            <PriceTable head={["Operation", "Rate"]} rows={[
              ["Create UPI ID", "₹0.00 / ID"],
              ["Collections to UPI ID", "₹0.00 / collection"],
              ["UPI verification", "₹1.00 / verification"],
            ]} />
            <p className="xp-lead">Operation-based pricing. Your commercial terms are confirmed before live access.</p>
          </>
        )}
        <p className="xp-fine">Illustrative rates only, excluding applicable GST. Final fees and eligible rails require confirmation.</p>
      </div>
    </div>
  );
}
