import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import ProductMotion from "@/components/product/ProductMotion";
import ProductFaq from "@/components/product/ProductFaq";
import { Actions, Closing, Eyebrow, PriceTable, Title } from "@/components/product/ui";
import SmoothScroll from "@/components/SmoothScroll";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "UPI API — UNOPAY",
  description: "Create merchant UPI IDs, generate QR codes and connect payment callbacks to your product.",
};

const FLOW = [
  ["Create an ID", "Issue a merchant UPI ID for an eligible business."],
  ["Generate a QR", "Present payment details in a QR or supported collect request."],
  ["Receive callbacks", "Listen for instant payment notifications and validate the event."],
  ["Update your product", "Match references and reflect the confirmed payment status."],
] as const;

const FEATURES = [
  ["Merchant UPI IDs", "Create and manage IDs linked to your merchant reference. Keep status and ownership clear."],
  ["QR generation", "Generate QR payment payloads for your merchant experience. Keep reference information with each request.", true],
  ["Collect requests and verification", "Create eligible collect requests and verify UPI details before starting the payment flow.", true],
  ["Instant callbacks", "Use event-driven updates rather than relying on the customer screen alone. Track callback delivery and reconcile status."],
] as const;

// illustrative QR: rows of 8px strips (never scannable)
const QR_ROWS: [number, number][][] = Array.from({ length: 21 }, (_, r) => {
  const out: [number, number][] = [];
  let x = 0;
  let seed = r * 7 + 3;
  while (x < 21) {
    seed = (seed * 31 + 11) % 97;
    const gap = seed % 3;
    const w = 1 + (seed % 4);
    x += gap;
    if (x >= 21) break;
    out.push([x, Math.min(w, 21 - x)]);
    x += w + 1;
  }
  return out;
});

export default function Page() {
  return (
    <>
      <SmoothScroll />
      <Nav fluid />
      <main className="pp pp-pre pp-upi">
        <section className="pp-hero" data-hero>
          <div className="wrap hero-cols">
            <div className="hero-copy">
              <p className="pp-eyebrow" data-reveal>UPI API</p>
              <Title tag="h1" a="Meet customers" b="where they pay." br className="lg" />
              <p className="pp-sub" data-reveal>
                Create merchant UPI IDs, generate QR codes and connect payment callbacks to your product. Familiar payments. A clearer developer workflow.
              </p>
              <Actions primary="Get Started" secondary="Read the docs" />
            </div>
            <div className="studio" data-pop>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/ui/soft-hill.png" alt="" />
              <span className="mint" />
              <div className="qr-card">
                <p>UPI PAYMENT</p>
                <div className="qr-box">
                  <div className="qr" aria-hidden>
                    <span className="qr-scan" />
                    {QR_ROWS.map((row, r) => (
                      <div className="qr-r" key={r}>
                        {row.map(([x, w]) => (
                          <i key={x} style={{ left: `${(x / 21) * 100}%`, width: `${(w / 21) * 100}%` }} />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
                <small>Illustrative QR · Not scannable</small>
              </div>
              <span className="qr-pill"><b className="live" /> Payment event · Example</span>
            </div>
          </div>
        </section>

        <section className="pp-sec bg-mint">
          <div className="wrap">
            <Eyebrow>MAKE THE CONNECTION</Eyebrow>
            <Title a="From UPI ID to payment" b="event." />
            <div className="pp-steps white">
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

        <section className="pp-sec">
          <div className="wrap">
            <div className="pp-split-head">
              <div>
                <Eyebrow>A NATIVE PAYMENT EXPERIENCE</Eyebrow>
                <Title a="Familiar to customers." b="Useful to builders." br />
              </div>
              <p className="pp-note top" data-reveal>Connect the front-end payment moment to your back-office workflow.</p>
            </div>
            <div className="pp-grid2">
              {FEATURES.map(([t, b, tint]) => (
                <article className={`pp-card${tint ? " tint2" : ""}`} data-step key={t}>
                  <h3>{t}</h3>
                  <p>{b}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="pp-sec bg-sage">
          <div className="wrap">
            <Eyebrow>PRICING BY OPERATION</Eyebrow>
            <Title a="Plan for every payment" b="touchpoint." />
            <PriceTable head={["Operation", "Rate"]} rows={[["Create UPI ID", "₹0.00 / ID"], ["Collections to UPI ID", "₹0.00 / collection"], ["UPI verification", "₹1.00 / verification"]]} />
            <p className="pp-note left" data-reveal>Operation-based pricing. Your commercial terms are confirmed before live access.</p>
            <p className="pp-fine" data-reveal>Illustrative rates only, excluding applicable GST. Final fees and eligible rails require confirmation.</p>
            <Actions primary="Get Started" secondary="Contact sales" />
          </div>
        </section>

        <section className="pp-sec bg-flow">
          <div className="wrap">
            <Eyebrow>MONEY IN MOTION</Eyebrow>
            <Title a="Build beyond the payment" b="moment." />
            <div className="pp-duo" data-group>
              <article className="pp-card big">
                <span className="pp-idx">PRODUCT STACK</span>
                <h3 className="serif-h">Collections</h3>
                <p>Create unique virtual accounts per customer and receive funds alerts.</p>
                <Link href="/collections" className="pp-link">Explore collections ↗</Link>
              </article>
              <article className="pp-card big">
                <span className="pp-idx">PRODUCT STACK</span>
                <h3 className="serif-h">Payouts</h3>
                <p>Send to bank accounts or UPI IDs. Follow transfers with status checks.</p>
                <Link href="/payouts" className="pp-link">Explore payouts ↗</Link>
              </article>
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
