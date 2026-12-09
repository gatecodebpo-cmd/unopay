import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import ProductMotion from "@/components/product/ProductMotion";
import RequestForm, { type Field } from "@/components/product/RequestForm";
import { Actions, Closing, Title } from "@/components/product/ui";
import SmoothScroll from "@/components/SmoothScroll";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact — UNOPE",
  description: "Tell us what your team is building and talk infrastructure with UNOPE.",
};

const FIELDS: Field[] = [
  { name: "name", label: "Full name *", placeholder: "Ananya Rao", required: true, pair: true },
  { name: "email", label: "Work email *", type: "email", placeholder: "ananya@nila.example", required: true },
  { name: "company", label: "Company *", placeholder: "Nila Commerce", required: true, pair: true },
  { name: "phone", label: "Phone (optional)", type: "tel", placeholder: "+91 00000 00000" },
  { name: "interest", label: "I'm interested in *", type: "select", options: ["Payouts", "Collections", "UPI", "Managed services / custom finapps", "Other"], hint: "Payouts · Collections · UPI · Managed services / custom finapps · Other", required: true },
  { name: "message", label: "Message *", type: "textarea", placeholder: "Discuss pricing for 10,000 monthly seller payouts.", required: true },
];

export default function Page() {
  return (
    <>
      <SmoothScroll />
      <Nav fluid />
      <main className="pp pp-pre pp-contact">
        <section className="xc-hero" data-hero>
          <div className="xc-left">
            <div className="xc-bg" aria-hidden data-parallax="0.06">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/ui/contact-hill.png" alt="" />
            </div>
            <div className="xc-copy">
              <p className="pp-eyebrow" data-reveal>LET&apos;S BUILD TOGETHER</p>
              <Title tag="h1" a="Tell us the idea." b="We'll talk infrastructure." br className="xc-title" />
              <p className="pp-sub" data-reveal>
                Exploring APIs, planning payment operations or looking for a custom financial application? Tell us what your team needs.
              </p>
              <Actions primary="Get Started" secondary="Developer resources" secondaryHref="/documentation" />
            </div>
          </div>
          <div className="xc-right">
            <div className="xc-card" data-reveal>
              <RequestForm
                head={
                  <>
                    <p className="pp-eyebrow">START A CONVERSATION</p>
                    <h2 className="xs-h">What are you <em>building?</em></h2>
                    <h3 className="xp-h3">Talk to the UNOPE team</h3>
                    <p className="xp-lead">Fields marked * are required. Please don&apos;t include account numbers, credentials or sensitive payment data.</p>
                  </>
                }
                fields={FIELDS}
                consent="I agree to be contacted about this request. See the Privacy Policy for how information is handled."
                submit="Submit request"
                foot="We'll use these details to respond to your enquiry. Never share passwords or API keys."
                done="Thanks. This is a static example, so nothing was sent."
              />
            </div>
          </div>
        </section>

        <section className="pp-sec bg-mist">
          <div className="wrap">
            <div className="xp-cards" data-group style={{ ["--n" as string]: 3 }}>
              <article className="xp-card mint">
                <h3>Business and support</h3>
                <p>Questions about your use case, onboarding or existing payment operations.</p>
                <b className="xp-mail">support@unope.example</b>
                <small>Demo contact · not monitored</small>
              </article>
              <article className="xp-card">
                <h3>Developer help</h3>
                <p>Bring an endpoint and a redacted request. Keep credentials and payment data private.</p>
                <b className="xp-mail">developers@unope.example</b>
                <small>Demo contact · not monitored</small>
              </article>
              <article className="xp-card">
                <h3>Find us in India</h3>
                <b className="xp-mail">Nila House, 24 Garden Avenue, Bengaluru, Karnataka 560025, India</b>
                <small>Fictional demo office. Verify business details before publication.</small>
              </article>
            </div>
            <Link href="/documentation" className="pp-link" data-reveal>Read the docs</Link>
          </div>
        </section>

        <Closing a="Prefer to start with the" b="APIs?" sub="Explore the sandbox, connect your first workflow and bring your questions to the conversation." secondaryHref="/documentation" />
      </main>
      <Footer />
      <ProductMotion />
    </>
  );
}
