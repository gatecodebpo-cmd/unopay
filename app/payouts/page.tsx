import type { Metadata } from "next";
import Nav from "@/components/Nav";
import ProductMotion from "@/components/product/ProductMotion";
import ProductFaq from "@/components/product/ProductFaq";
import { Actions, Closing, Eyebrow, PriceTable, Title } from "@/components/product/ui";
import SmoothScroll from "@/components/SmoothScroll";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Payouts — UNOPAY",
  description: "Pay vendors, partners and customers through one developer-friendly API.",
};

const FEATURES = [
  ["Four rails. One integration.", "Send IMPS, NEFT, RTGS and UPI transfers to eligible bank accounts or UPI IDs. Choose the rail that fits your workflow.", true],
  ["24/7 instant transfers", "Build around instant-transfer rails where available. Processing remains subject to bank, rail and beneficiary availability."],
  ["Routing with context", "Plan smart routing around supported rails, amount limits and bank availability. Keep routing decisions visible to your operations team."],
  ["Know where money is", "Check real-time status and consume webhook events. Reconcile using your reference ID rather than treating request acceptance as settlement."],
] as const;

const FLOW = [
  ["Add a recipient", "To initiate a transfer, ensure you have the correct bank account details along with the IFSC code, or alternatively, an eligible UPI ID. It is crucial to validate all details thoroughly before proceeding with the transaction to avoid any errors or delays in processing."],
  ["Create a payout", "Select your preferred transfer method from IMPS, NEFT, RTGS, or UPI. Additionally, make sure to attach a unique business reference number to your transaction for tracking and reconciliation purposes, ensuring a smooth payment process."],
  ["Track the event", "Monitor the status of your transactions closely and be prepared to handle various webhook events, including processing updates, success confirmations, and failure notifications. This will help you maintain transparency and efficiency in your payment operations."],
  ["Reconcile", "After completing the transactions, ensure that you match the final outcomes with your ledger entries. Investigate any discrepancies or exceptions that arise to maintain accurate financial records and uphold the integrity of your financial operations."],
] as const;

export default function Page() {
  return (
    <>
      <SmoothScroll />
      <Nav fluid />
      <main className="pp pp-pre pp-payouts">
        <section className="pp-hero center" data-hero>
          <Title tag="h1" a="Move money." b="Keep building." br className="center xl" />
          <p className="pp-sub" data-reveal>
            Pay vendors, partners and customers through one developer-friendly API. Follow every transfer from request to confirmation.
          </p>
          <Actions primary="Get Started" secondary="Read the docs" center />
        </section>

        <section className="pp-sec">
          <div className="wrap">
            <div className="pp-split-head">
              <div>
                <Eyebrow>LESS CHASING. MORE CLARITY.</Eyebrow>
                <Title a="Less chasing." b="More clarity." />
              </div>
              <p className="pp-note" data-reveal>
                Connect your product and finance workflow without losing the details.
              </p>
            </div>
            <div className="pp-grid2">
              {FEATURES.map(([t, b, tint], i) => (
                <article className={`pp-card${tint ? " tint" : ""}`} data-step key={t}>
                  <span className="pp-idx">{`0${i + 1}/04`}</span>
                  <h3>{t}</h3>
                  <p>{b}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="pp-sec bg-mist">
          <div className="wrap">
            <Eyebrow>CONNECTED BUILDING BLOCKS</Eyebrow>
            <Title a="Money in." b="Money out." />
            <div className="pp-duo" data-group>
              <article className="pp-card big lime">
                <span className="pp-idx">CURRENT STACK</span>
                <h3 className="serif-h">Payouts</h3>
                <p>Send to bank accounts or UPI IDs. Follow transfers with status checks.</p>
                <div className="chips">
                  {["Vendor payment", "Partner settlement", "Customer refund"].map((c) => (
                    <span className="pp-chip" key={c}>
                      {c}
                    </span>
                  ))}
                </div>
              </article>
              <article className="pp-card big">
                <span className="pp-idx">PRODUCT STACK</span>
                <h3 className="serif-h">Collections</h3>
                <p>Create unique virtual accounts per customer and receive funds alerts.</p>
                <div className="va">
                  <b>VIRTUAL ACCOUNT</b>
                  <span>₹1,24,500.00 · Payment received via UPI</span>
                </div>
                <Link href="/collections" className="pp-link">
                  Explore collections ↗
                </Link>
              </article>
            </div>
          </div>
        </section>

        <section className="pp-sec pp-dark">
          <span className="spot" aria-hidden />
          <div className="wrap">
            <Eyebrow>A CLEAR PATH FOR EVERY PAYOUT.</Eyebrow>
            <Title a="A clear path for every" b="payout." />
            <p className="pp-sub" data-reveal>
              Start with a verified recipient. End with a traceable payment record.
            </p>
            <div className="tl">
              <span className="tl-line" data-line aria-hidden />
              {FLOW.map(([t, b], i) => (
                <div className="tl-row" data-step data-from="left" key={t}>
                  <span className="tl-n">{`0${i + 1}`}</span>
                  <div>
                    <h3>{t}</h3>
                    <p>{b}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="pp-sec">
          <div className="wrap pp-pricing">
            <div className="intro">
              <Eyebrow>PRICING THAT FITS THE FLOW</Eyebrow>
              <Title a="Plan your payout" b="costs." />
              <Actions primary="Get Started" secondary="View all pricing" />
            </div>
            <div className="tables">
              <PriceTable cols={3} head={["Amount/schedule", "IMPS", "UPI"]} rows={[["Up to ₹1,000", "₹2.00 / transfer", "₹1.00 / transfer"], ["₹1,001–₹25,000", "₹4.00 / transfer", "₹1.00 / transfer"]]} />
              <PriceTable cols={3} head={["Transfer rail", "In banking hours", "Outside banking hours"]} rows={[["NEFT", "₹2.00 / transfer", "₹2.00 / transfer"], ["RTGS", "₹10.00 / transfer", "₹10.00 / transfer"]]} />
              <p className="pp-note" data-reveal>Illustrative slab structure. Confirm eligible amount limits and schedules during onboarding.</p>
              <p className="pp-fine" data-reveal>Illustrative rates only, excluding applicable GST. Final fees and eligible rails require confirmation.</p>
            </div>
          </div>
        </section>

        <section className="pp-sec bg-faq">
          <div className="wrap pp-faq">
            <div className="intro">
              <Eyebrow>A LITTLE MORE CLARITY</Eyebrow>
              <Title a="Frequently asked" b="questions." br />
            </div>
            <ProductFaq />
          </div>
        </section>

        <Closing />
      </main>
      <Footer />
      <ProductMotion />
    </>
  );
}
