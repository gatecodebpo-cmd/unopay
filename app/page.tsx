import Loader from "@/components/Loader";
import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import CalmScore from "@/components/CalmScore";
import About from "@/components/About";
import Security from "@/components/Security";
import Faq from "@/components/Faq";
import Waitlist from "@/components/Waitlist";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Loader />
      <SmoothScroll />
      <Nav wide />
      <main>
        <Hero />
        <Features />
        <CalmScore />
        <About />
        <Security />
        <Faq />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}
