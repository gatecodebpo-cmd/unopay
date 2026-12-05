import type { Metadata } from "next";
import Nav from "@/components/Nav";
import ProductMotion from "@/components/product/ProductMotion";
import UseCases from "@/components/product/UseCases";
import { Actions, Closing, Eyebrow, Title } from "@/components/product/ui";
import SmoothScroll from "@/components/SmoothScroll";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Use cases — UNOPAY",
  description: "Bring collections, payouts and UPI into the workflows your business actually runs.",
};

export default function Page() {
  return (
    <>
      <SmoothScroll />
      <Nav fluid />
      <main className="pp pp-pre pp-usecases">
        <section className="pp-hero center" data-hero>
          <Eyebrow>YOUR VISION. OUR FOUNDATION.</Eyebrow>
          <Title tag="h1" a="Different products." b="Connected possibilities." br className="center lg" />
          <p className="pp-sub" data-reveal>
            Bring collections, payouts and UPI into the workflows your business actually runs. Choose the stack. Keep the context.
          </p>
          <Actions primary="Get Started" secondary="Explore the stacks" center />
        </section>
        <UseCases />
        <Closing a="Your use case doesn't fit a box?" b="Good." sub="Start in the sandbox. Bring your team and your use case; we'll help you plan the path to live access." />
      </main>
      <Footer />
      <ProductMotion />
    </>
  );
}
