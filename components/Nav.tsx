"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, onIntro } from "@/lib/gsap";

const LINKS = [
  ["Payouts", "/payouts"],
  ["Collections", "/collections"],
  ["UPI", "/upi"],
  ["Use cases", "/use-cases"],
] as const;

export default function Nav({ dark = false, fluid = false }: { dark?: boolean; fluid?: boolean }) {
  const root = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".nav-logo, .nav-links a, .nav-actions > *", { opacity: 0, y: -14 });
      gsap.set(".nav-hair", { scaleX: 0 });
    }, root.current ?? undefined);
    // pages without the loader (product pages) play the nav entrance right away
    const hasLoader = !!document.querySelector(".loader");
    const off = (hasLoader ? onIntro : (cb: () => void) => { cb(); return () => {}; })(() => {
      gsap.context(() => {
        gsap
          .timeline({ delay: 0.15 })
          .to(".nav-logo", { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" })
          .to(
            ".nav-links a, .nav-actions > *",
            { opacity: 1, y: 0, duration: 0.7, stagger: 0.06, ease: "power3.out" },
            0.1,
          )
          .to(".nav-hair", { scaleX: 1, duration: 1.2, ease: "power3.inOut" }, 0.2);
      }, root.current ?? undefined);
    });
    return () => {
      off();
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (!fluid && y > 400 && y > last + 4) setHidden(true);
      else if (y < last - 4) setHidden(false);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      ref={root}
      className={`nav${dark ? " nav-dark" : ""}${fluid ? " nav-fluid" : ""}${scrolled ? " scrolled" : ""}${hidden ? " hidden" : ""}`}
    >
      <div className="wrap nav-inner">
        <a href="/" className="nav-logo">
          UNOPAY
        </a>
        <nav className="nav-links" aria-label="Primary">
          {LINKS.map(([label, href]) => (
            <a key={label} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <a href="/#waitlist" className="login">
            Log in
          </a>
          <a href="/#waitlist" className="btn btn-primary">
            Get started
          </a>
        </div>
        <span className="nav-hair" />
      </div>
    </header>
  );
}
