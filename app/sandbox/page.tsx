import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import ProductMotion from "@/components/product/ProductMotion";
import ProductFaq from "@/components/product/ProductFaq";
import RequestForm, { type Field } from "@/components/product/RequestForm";
import { Actions, Closing, Eyebrow, Title } from "@/components/product/ui";
import SmoothScroll from "@/components/SmoothScroll";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Sandbox access — UNOPE",
  description: "Request a sandbox workspace for Payouts, Collections and UPI and test your integration before Live access.",
};

const SIDE = [["▦", "Workspace"], ["⌁", "Keys"], ["↗", "Webhooks"], ["›_", "Test requests"]] as const;

const FIELDS: Field[] = [
  { name: "name", label: "Full name *", placeholder: "Ananya Rao", required: true, pair: true },
  { name: "email", label: "Work email *", type: "email", placeholder: "ananya@nila.example", required: true },
  { name: "company", label: "Company *", placeholder: "Nila Commerce", required: true },
  { name: "stack", label: "Stack interest *", type: "select", options: ["Payouts", "Collections", "UPI"], hint: "Payouts · Collections · UPI", required: true },
  { name: "usecase", label: "Your use case *", type: "textarea", placeholder: "Test seller payouts and payment reconciliation.", required: true },
];

const REFS = [
  ["Getting Started", "Set up credentials, make an illustrative request and follow its outcome.", "/documentation"],
  ["Authentication", "Keep API keys on the server and separate Sandbox from Live.", "/documentation/authentication"],
  ["Webhooks", "Validate and persist events; make duplicate handling safe.", "/documentation/webhooks"],
  ["Error codes", "Inspect a response before retrying the original operation.", "/documentation/error-codes"],
  ["Open documentation", "", "/documentation"],
] as const;

const FAQ: [string, string][] = [
  ["Does the sandbox move real money?", "No. Use test data to explore workflows. Sandbox and Live use separate credentials; live access is subject to business onboarding and enabled capabilities."],
  ["What should I prepare for live access?", "Prepare your business details, payment flows and expected volumes. Confirm verification requirements with our onboarding team."],
];

export default function Page() {
  return (
    <>
      <SmoothScroll />
      <Nav fluid />
      <main className="pp pp-pre pp-sandbox">
        <section className="pp-hero xh sandbox" data-hero>
          <div className="xh-bg" aria-hidden data-parallax="0.08">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/ui/sandbox-hero.png" alt="" />
          </div>
          <div className="wrap xh-in">
            <Title tag="h1" a="Test the workflow." b="Then build what's next." br className="lg" />
            <p className="pp-sub" data-reveal>
              Request a sandbox workspace for Payouts, Collections and UPI. Explore the integration before your team plans Live access.
            </p>
            <Actions primary="Get Started" secondary="Read the docs" secondaryHref="/documentation" />
          </div>
        </section>

        <section className="pp-sec bg-mist" id="request">
          <div className="wrap">
            <div className="xs-dash" data-reveal>
              <aside className="xs-side">
                <p className="xs-eb">DEVELOPER SANDBOX</p>
                <p className="xs-brand">UNOPE</p>
                {SIDE.map(([i, l], k) => (
                  <div className={`xs-item${k === 0 ? " on" : ""}`} key={l}><span>{i}</span><b>{l}</b></div>
                ))}
                <p className="xs-small">Static workspace preview</p>
              </aside>
              <div className="xs-surface">
                <div className="xs-intro">
                  <p className="pp-eyebrow">REQUEST SANDBOX ACCESS</p>
                  <h2 className="xs-h">Tell us what you want to <em>test.</em></h2>
                  <p className="pp-sub">A little context helps us point you to the right stack. Use this environment to test your integration, not to move real money.</p>
                </div>
                <div className="xs-grid">
                  <RequestForm
                    head={<><h3 className="xp-h3">Request access</h3><p className="xp-lead">All fields marked * are required.</p></>}
                    fields={FIELDS}
                    consent="I agree to the Terms of Use and acknowledge the Privacy Policy."
                    note={<div className="dc-note"><span>Do not submit account credentials or real customer payment details. This is a static form example; it does not send data.</span></div>}
                    submit="Request sandbox access"
                    done="Thanks. This is a static example, so nothing was sent."
                  />
                  <div className="xp-card mint xs-notes">
                    <p className="pp-eyebrow">ACCESS NOTES</p>
                    <h3>Sandbox account activated instantly</h3>
                    <p>Live access subject to onboarding. Test credentials and synthetic data stay separate from Live. Enabled capabilities are confirmed during onboarding.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pp-sec">
          <div className="wrap">
            <Eyebrow>TEST FIRST. LAUNCH DELIBERATELY.</Eyebrow>
            <Title a="A safe place to learn the" b="flow." />
            <p className="pp-sub wide" data-reveal>
              Explore requests, response handling and callbacks without moving real money. Keep keys server-side, store useful references and test exceptions before launch.
            </p>
            <div className="dc-note xp-note" data-reveal>
              <b>Sandbox ≠ Live</b>
              <span>Sandbox activation is for testing. Live money movement requires separate credentials, business onboarding and confirmation of available capabilities.</span>
            </div>
          </div>
        </section>

        <section className="pp-sec xp-white">
          <div className="wrap">
            <Eyebrow>YOUR NEXT REFERENCE</Eyebrow>
            <Title a="Start with the" b="foundations." />
            <div className="xp-cards refs" data-group>
              {REFS.map(([t, b, h]) => (
                <Link href={h} className="xp-card link" key={t}>
                  <h3>{t}</h3>
                  {b && <p>{b}</p>}
                  <span className="go">Explore ↗</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="pp-sec bg-faq">
          <div className="wrap">
            <div className="xp-faq">
              <div>
                <Eyebrow>A LITTLE MORE CLARITY</Eyebrow>
                <Title a="Frequently asked" b="questions." />
              </div>
              <ProductFaq items={FAQ} />
            </div>
          </div>
        </section>

        <Closing a="Big ideas deserve" b="a better foundation." secondaryHref="/documentation" />
      </main>
      <Footer />
      <ProductMotion />
    </>
  );
}
