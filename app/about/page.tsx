import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import ProductMotion from "@/components/product/ProductMotion";
import { Actions, Closing, Eyebrow, Title } from "@/components/product/ui";
import SmoothScroll from "@/components/SmoothScroll";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About — UNOPE",
  description: "Developer-friendly financial infrastructure for Indian businesses.",
};

const FACTS = [
  ["3", "API stacks", "Payouts, Collections and UPI. Modular building blocks for money movement."],
  ["4", "Transfer rails", "IMPS, NEFT, RTGS and UPI, subject to supported flows and availability."],
  ["1", "Shared approach", "Developer-first requests, traceable references and event-driven operations."],
] as const;

const SIDES = [
  ["For the team that builds", "Less stitching. More shipping.", ["Use modular APIs and a sandbox-first workflow. Keep implementation context alongside the payment reference, not buried in a spreadsheet.", "Start with one stack. Test responses and exceptions. Connect callbacks before you plan launch."]],
  ["For the team that operates", "Follow the money. Keep the context.", ["Follow statuses, review exceptions and reconcile incoming and outgoing money. Give finance and engineering a common language.", "Connect each business operation to its reference, its events and its final outcome."]],
] as const;

const STACKS = [
  ["Payouts", "Send to bank accounts or UPI IDs. Follow transfers with status checks.", "/payouts"],
  ["Collections", "Create unique virtual accounts per customer and receive funds alerts.", "/collections"],
  ["UPI", "Create merchant UPI IDs and QR codes; connect payment callbacks.", "/upi"],
] as const;

const TRUST = [
  ["Control access deliberately", "Plan server-side key storage, appropriate operational access and credential rotation. Keep Sandbox and Live environments clearly separated."],
  ["Design for traceability", "Use references, event logs and status checks to make payment outcomes reviewable. Review data handling and retention before launch."],
  ["Onboard with context", "Discuss business eligibility, supported capabilities and applicable bank or regulatory requirements before enabling a live workflow."],
] as const;

export default function Page() {
  return (
    <>
      <SmoothScroll />
      <Nav fluid />
      <main className="pp pp-pre pp-about">
        <section className="pp-hero xh about" data-hero>
          <div className="xh-bg" aria-hidden data-parallax="0.08">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/ui/about-hero.png" alt="" />
          </div>
          <div className="wrap xh-in">
            <Title tag="h1" a="Your ambition." b="A connected foundation." br className="lg" />
            <p className="pp-sub" data-reveal>
              We&apos;re building developer-friendly financial infrastructure for Indian businesses. So teams can spend more time on their product and less time stitching payment workflows together.
            </p>
            <Actions primary="Get Started" secondary="Explore the docs" secondaryHref="/documentation" />
          </div>
        </section>

        <section className="pp-sec">
          <div className="wrap">
            <Eyebrow>WHY WE EXIST</Eyebrow>
            <Title a="Good ideas shouldn't get lost in the" b="plumbing." />
            <div className="xp-cards" data-group style={{ ["--n" as string]: 2 }}>
              <article className="xp-card paper">
                <h3>Our mission</h3>
                <p>Make it simpler for businesses to connect payments, payouts and banking workflows to their products. Bring clear references, understandable states and useful events to the way money moves.</p>
              </article>
              <article className="xp-card paper">
                <h3>Who we are</h3>
                <p>UNOPE is a B2B fintech platform for developers, founders and finance teams building in India. We focus on the infrastructure between a product experience and its financial operations.</p>
                <p>From paying a partner to matching an incoming collection, our aim is a connected workflow—not another disconnected integration.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="pp-sec bg-mint">
          <div className="wrap">
            <Eyebrow>THE PRODUCT, IN PERSPECTIVE</Eyebrow>
            <Title a="A focused stack." b="More possibility." />
            <p className="pp-sub wide" data-reveal>Product facts, not adoption claims. Choose what your workflow needs and build from there.</p>
            <div className="xp-cards" data-group style={{ ["--n" as string]: 3 }}>
              {FACTS.map(([n, t, b]) => (
                <article className="xp-card paper" key={t}>
                  <div className="xp-num" data-num={n}>{n}</div>
                  <h3>{t}</h3>
                  <p>{b}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="pp-sec">
          <div className="wrap">
            <Eyebrow>WHY UNOPE</Eyebrow>
            <Title a="Built for both sides of the" b="handoff." />
            <p className="pp-sub wide" data-reveal>Engineering and operations should not have to piece together two different stories about the same payment.</p>
            <div className="xp-cards" data-group style={{ ["--n" as string]: 2 }}>
              {SIDES.map(([k, t, ps]) => (
                <article className="xp-card" key={t}>
                  <span className="xp-kicker">{k}</span>
                  <h3>{t}</h3>
                  {ps.map((p) => <p key={p}>{p}</p>)}
                </article>
              ))}
            </div>
            <h3 className="xp-h3 gap" data-reveal>Three stacks. Practical building blocks.</h3>
            <div className="xp-cards tight" data-group style={{ ["--n" as string]: 3 }}>
              {STACKS.map(([t, b, h]) => (
                <Link href={h} className="xp-card link" key={t}>
                  <h3>{t}</h3>
                  <p>{b}</p>
                  <span className="go">Explore ↗</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="pp-sec bg-mist">
          <div className="wrap">
            <Eyebrow>SECURITY AND RESPONSIBILITY</Eyebrow>
            <Title a="Trust comes from the" b="details." />
            <p className="pp-sub wide" data-reveal>Security is an implementation discipline. Our approach starts with deliberate access, traceable operations and the requirements of your workflow.</p>
            <div className="xp-cards" data-group style={{ ["--n" as string]: 3 }}>
              {TRUST.map(([t, b]) => (
                <article className="xp-card" key={t}><h3>{t}</h3><p>{b}</p></article>
              ))}
            </div>
            <div className="dc-note xp-note" data-reveal>
              <b>An approach, not a certification claim.</b>
              <span>These principles describe how to plan an integration. No certification, regulatory approval or independently verified security guarantee is asserted here. Confirm relevant controls and responsibilities during onboarding.</span>
            </div>
            <div className="pp-actions" data-reveal>
              <Link href="/#waitlist" className="btn btn-primary">Get Started</Link>
            </div>
          </div>
        </section>

        <Closing a="Big ideas deserve a better" b="foundation." secondaryHref="/documentation" />
      </main>
      <Footer />
      <ProductMotion />
    </>
  );
}
