import type { Metadata } from "next";
import Nav from "@/components/Nav";
import ProductMotion from "@/components/product/ProductMotion";
import ProductFaq from "@/components/product/ProductFaq";
import PricingTabs from "@/components/product/PricingTabs";
import { Actions, Closing, Eyebrow, Title } from "@/components/product/ui";
import SmoothScroll from "@/components/SmoothScroll";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Pricing — UNOPE",
  description: "Explore the illustrative pricing structure for Payouts, Collections and UPI.",
};

const FAQ: [string, string][] = [
  ["How is pricing confirmed?", "Displayed rates are illustrative. Contact our team to discuss your products, expected volume, applicable GST and final commercial terms."],
  ["Is GST included?", "Sample rates exclude applicable GST. Your final quotation and invoice will specify taxes."],
  ["Can we discuss volume-based pricing?", "Share your monthly volumes and required products with our team for a tailored quotation."],
  ["What happens during onboarding?", "Share your business details and use case. Confirm pricing and live-access requirements with our team."],
];

export default function Page() {
  return (
    <>
      <SmoothScroll />
      <Nav fluid />
      <main className="pp pp-pre pp-pricepage">
        <section className="pp-hero xh pricing" data-hero>
          <div className="xh-bg" aria-hidden data-parallax="0.08">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/ui/docs-hero.png" alt="" />
          </div>
          <div className="wrap xh-in center">
            <p className="pp-eyebrow center" data-reveal>CLEAR COMMERCIAL FOUNDATIONS</p>
            <Title tag="h1" a="Pick your stack." b="Plan your next step." br className="center xl" />
            <p className="pp-sub" data-reveal>
              Explore the pricing structure for payouts, collections and UPI. Talk to our team to confirm rates for your business and volume.
            </p>
            <Actions center primary="Get Started" secondary="Contact sales" secondaryHref="/contact" />
          </div>
        </section>

        <section className="pp-sec">
          <div className="wrap">
            <div className="xp-prhead">
              <div>
                <Eyebrow>PRICING BY PRODUCT</Eyebrow>
                <Title a="The details, without the" b="guesswork." />
                <p className="pp-sub wide" data-reveal>Pick a product to see its pricing structure. Amount slabs and schedules are illustrative; rates remain unconfirmed.</p>
              </div>
              <div className="dc-note" data-reveal>
                <b>Simple rates. Clear planning.</b>
                <span>Illustrative rates for planning, excluding GST. Final fees and eligible rails are confirmed during onboarding.</span>
              </div>
            </div>
            <PricingTabs />
          </div>
        </section>

        <section className="pp-sec bg-feat">
          <div className="wrap">
            <div className="xp-faq">
              <div>
                <Eyebrow>A LITTLE MORE CLARITY</Eyebrow>
                <Title a="A little more" b="clarity." />
              </div>
              <ProductFaq items={FAQ} />
            </div>
          </div>
        </section>

        <Closing a="More volume? Let's plan" b="together." secondaryHref="/documentation" />
      </main>
      <Footer />
      <ProductMotion />
    </>
  );
}
