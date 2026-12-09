import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import ProductMotion from "@/components/product/ProductMotion";
import { Actions, Closing, Eyebrow, Title } from "@/components/product/ui";
import SmoothScroll from "@/components/SmoothScroll";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Marketplace — UNOPE",
  description: "Connect buyer collections and seller payouts around a shared order reference.",
};

const FLOW = [
  ["Collect", "Buyer pays using an assigned virtual account or merchant UPI experience."],
  ["Match", "Link the collection event to order_208 and confirm receipt in your ledger."],
  ["Settle", "Create an eligible seller payout using settlement_208 as the business reference."],
  ["Review", "Track payout status, handle exceptions and retain the reconciliation record."],
] as const;

const TEAMS = [
  ["For engineering", "Keep collection and payout events tied to stable product references."],
  ["For finance", "See what is matched, processing or needs investigation in one operational flow."],
  ["For sellers", "Reflect confirmed payout status instead of an ambiguous payment request."],
] as const;

const DETAILS = [
  ["Transfer rail", "IMPS"],
  ["Business reference", "settlement_208"],
  ["Example status", "Processing"],
] as const;

export default function Page() {
  return (
    <>
      <SmoothScroll />
      <Nav fluid />
      <main className="pp pp-pre pp-marketplace">
        <section className="pp-hero dark" data-hero>
          <div className="hero-bg" aria-hidden data-parallax="0.1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/ui/study-marketplace.png" alt="" />
          </div>
          <div className="hero-bg-fade" aria-hidden />
          <div className="wrap hero-cols solo">
            <div className="hero-copy">
              <p className="pp-eyebrow lime" data-reveal>USE CASE / MARKETPLACE</p>
              <Title tag="h1" a="Connect the order." b="Complete the money flow." br className="lg" />
              <p className="pp-sub" data-reveal>
                Help buyers pay and sellers get paid. Keep incoming funds, settlements and exceptions connected to a single order reference.
              </p>
              <Actions primary="Get Started" secondary="Read the docs" />
            </div>
          </div>
        </section>

        <section className="pp-sec bg-mist">
          <div className="wrap">
            <Eyebrow>THE MARKETPLACE FLOW</Eyebrow>
            <Title a="A path from buyer to" b="seller." />
            <div className="pp-steps">
              {FLOW.map(([t, b], i) => (
                <article className="pp-step" data-step data-from="left" key={t}>
                  <span className="n">{`0${i + 1}`}</span>
                  <h3>{t}</h3>
                  <p>{b}</p>
                  {i < 3 && <span className="arrow" aria-hidden>→</span>}
                </article>
              ))}
            </div>
            <div className="mp-note" data-reveal>
              <b>Keep business rules in your product</b>
              <span>Settlement timing, seller eligibility and refund approvals are your business policies. UNOPE connects the payment operations; it does not define marketplace obligations.</span>
            </div>
          </div>
        </section>

        <section className="pp-sec">
          <div className="wrap">
            <Eyebrow>CONNECTED MARKETPLACE WORKFLOWS</Eyebrow>
            <Title a="One structure." b="Four use cases." />
            <p className="pp-sub" data-reveal>
              Connect buyer collections and seller payouts around a shared order reference. Explore the workflow, supporting products and implementation considerations for your marketplace.
            </p>
            <div className="pp-duo" data-group>
              <article className="pp-card big">
                <h3>The operational gap</h3>
                <p>Orders, receipts and seller payouts often sit in different systems. Finance sees money; your product sees orders. Refunds and unsettled balances need manual investigation.</p>
              </article>
              <article className="pp-card big lime">
                <h3>Bring the references together</h3>
                <p>Assign customer payment details, map funds events to order IDs and create seller payouts with settlement references. Track each final status before closing the ledger entry.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="pp-sec bg-feat">
          <div className="wrap">
            <Eyebrow>RECOMMENDED STACK</Eyebrow>
            <Title a="Two stacks." b="One shared context." />
            <p className="pp-sub" data-reveal>
              Use Collections to identify incoming funds and Payouts to move approved seller settlements. Add the UPI stack when your checkout needs merchant UPI IDs or QR codes.
            </p>
            <div className="pp-duo" data-group>
              <article className="pp-card big">
                <span className="pp-idx">PRODUCT STACK</span>
                <h3 className="serif-h">Collections</h3>
                <div className="va"><b>VIRTUAL ACCOUNT</b><span>₹1,24,500.00 · Payment received via UPI</span></div>
                <Link href="/collections" className="pp-link">Explore collections ↗</Link>
              </article>
              <article className="pp-card big">
                <span className="pp-idx">PRODUCT STACK</span>
                <h3 className="serif-h">Payouts</h3>
                <div className="va"><b>SETTLEMENT</b><span>settlement_208 · Processing</span></div>
                <Link href="/payouts" className="pp-link">Explore payouts ↗</Link>
              </article>
            </div>
          </div>
        </section>

        <section className="pp-sec bg-flow">
          <div className="wrap pp-ledger">
            <div className="intro">
              <Eyebrow>WHAT CHANGES FOR YOUR TEAM</Eyebrow>
              <Title a="Clearer handoffs." b="Traceable decisions." />
            </div>
            <div className="rows">
              {TEAMS.map(([t, b], i) => (
                <div className="lrow" data-step data-from="right" key={t}>
                  <span className="n">{`0${i + 1}`}</span>
                  <h3>{t}</h3>
                  <p>{b}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="pp-sec pp-dark">
          <span className="spot" aria-hidden />
          <div className="wrap">
            <Eyebrow>IMPLEMENTATION EXAMPLE</Eyebrow>
            <Title a="Start with the seller" b="settlement." />
            <p className="pp-sub" data-reveal>
              Illustrative request only. Confirm API fields, amount units and supported rails in the current documentation.
            </p>
            <div className="mp-impl" data-group>
              <div className="mp-card sheet">
                <span className="pp-idx">ILLUSTRATIVE SETTLEMENT</span>
                <h3>Seller settlement</h3>
                {DETAILS.map(([k, v]) => (
                  <div className="row" key={k}><b>{k}</b><span>{v}</span></div>
                ))}
              </div>
              <div className="mp-card trail">
                <h3>Keep the event trail intact.</h3>
                <p>Store the returned payment ID. Subscribe to payout events, validate each callback and query status when an outcome is unclear.</p>
                <div className="mp-warn">Do not automatically retry a transfer until its final state is known. Reconcile the confirmed result against your settlement reference.</div>
              </div>
            </div>
          </div>
        </section>

        <Closing a="Build around your marketplace, not around the" b="plumbing." />
      </main>
      <Footer />
      <ProductMotion />
    </>
  );
}
