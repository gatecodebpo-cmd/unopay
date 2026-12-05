import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import ProductMotion from "@/components/product/ProductMotion";
import ProductFaq from "@/components/product/ProductFaq";
import { Actions, Closing, Eyebrow, PriceTable, Title } from "@/components/product/ui";
import SmoothScroll from "@/components/SmoothScroll";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Collections — UNOPAY",
  description: "Create a unique virtual account for each customer and match collections to your ledger.",
};

const FLOW = [
  ["Create", "Map a unique virtual account to your customer ID."],
  ["Share", "Show the account details in your invoice or customer experience."],
  ["Receive", "Accept eligible UPI, NEFT, IMPS and RTGS payments."],
  ["Reconcile", "Use instant funds alerts and references to update your ledger."],
] as const;

const LEDGER = [
  ["Unique customer accounts", "Tie each incoming transfer to a dedicated customer ID. Keep multiple payments connected to the right account."],
  ["Bank account verification", "Check beneficiary bank details as part of your onboarding and payment workflow. Review exceptions before proceeding."],
  ["Funds alerts", "Receive collection events when incoming funds are reported. Validate and process each event before updating balances."],
  ["Reconciliation that follows the reference", "Match virtual account, customer and payment references. Keep duplicate and unmatched events visible for review."],
] as const;

export default function Page() {
  return (
    <>
      <SmoothScroll />
      <Nav fluid />
      <main className="pp pp-pre pp-collections">
        <section className="pp-hero dark" data-hero>
          <div className="hero-bg" aria-hidden data-parallax="0.1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/ui/landscape.png" alt="" />
          </div>
          <div className="hero-bg-fade" aria-hidden />
          <div className="wrap hero-cols">
            <div className="hero-copy">
              <p className="pp-eyebrow lime" data-reveal>COLLECTIONS API</p>
              <Title tag="h1" a="Every payment." b="In the right place." br className="lg" />
              <p className="pp-sub" data-reveal>
                Create a unique virtual account for each customer. Receive funds, get alerts and match collections to your ledger without the guesswork.
              </p>
              <Actions primary="Get Started" secondary="Read the docs" />
            </div>
            <div className="receipt" data-pop>
              <div className="r-head">
                <span>COLLECTIONS</span>
                <span>ILLUSTRATIVE</span>
              </div>
              <hr />
              <p className="r-amt" data-count="124500">₹1,24,500.00</p>
              <div className="life">
                <span className="st">Receive</span>
                <span className="ar">→</span>
                <span className="st">Match</span>
                <span className="ar">→</span>
                <span className="st">Reconcile</span>
              </div>
            </div>
          </div>
        </section>

        <section className="pp-sec bg-flow">
          <div className="wrap">
            <Eyebrow>FROM CUSTOMER TO LEDGER</Eyebrow>
            <Title a="One account." b="A clearer trail." />
            <div className="pp-steps">
              {FLOW.map(([t, b], i) => (
                <article className="pp-step" data-step key={t}>
                  <span className="n">{`0${i + 1}`}</span>
                  <h3>{t}</h3>
                  <p>{b}</p>
                  {i < 3 && <span className="arrow" aria-hidden>→</span>}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="pp-sec bg-feat">
          <div className="wrap pp-ledger">
            <div className="intro">
              <Eyebrow>THE DETAILS, CONNECTED</Eyebrow>
              <Title a="Built to keep it in" b="sync." />
              <p className="pp-note left" data-reveal>Give finance and engineering a shared view of incoming money.</p>
            </div>
            <div className="rows">
              {LEDGER.map(([t, b], i) => (
                <div className={`lrow${i % 2 ? " alt" : ""}`} data-step data-from="right" key={t}>
                  <span className="n">{`0${i + 1}`}</span>
                  <h3>{t}</h3>
                  <p>{b}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="pp-sec bg-feat">
          <div className="wrap">
            <Eyebrow>SIMPLE COMMERCIAL PLANNING</Eyebrow>
            <Title a="Know what you're building" b="on." />
            <PriceTable head={["Operation", "Rate"]} rows={[["Create virtual account", "₹5.00 / account"], ["Collections to virtual account", "₹2.00 / collection"], ["Verify bank details", "₹1.50 / verification"]]} />
            <p className="pp-note left" data-reveal>Operation-based pricing. Your commercial terms are confirmed before live access.</p>
            <p className="pp-fine" data-reveal>Illustrative rates only, excluding applicable GST. Final fees and eligible rails require confirmation.</p>
            <Actions primary="Get Started" secondary="Discuss your volume" />
          </div>
        </section>

        <section className="pp-sec bg-feat tight">
          <div className="wrap">
            <Eyebrow>EXPAND YOUR WORKFLOW</Eyebrow>
            <Title a="A connected" b="foundation." className="lime-em" />
            <div className="pp-duo" data-group>
              <article className="pp-card big forest">
                <span className="pp-idx lime">CURRENT STACK</span>
                <h3>Collections</h3>
                <p>Create unique virtual accounts per customer and receive funds alerts.</p>
              </article>
              <article className="pp-card big forest">
                <span className="pp-idx lime">PRODUCT STACK</span>
                <h3>Open banking</h3>
                <p>Connect your product to banking workflows. Bring account verification and financial operations into your stack.</p>
                <p className="swap">Your product <b>↔</b> Banking workflows</p>
                <Link href="/#faq" className="pp-link light">Explore open banking ↗</Link>
              </article>
            </div>
          </div>
        </section>

        <section className="pp-sec bg-feat">
          <div className="wrap pp-faq dark-acc">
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
