"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, onIntro } from "@/lib/gsap";

const GROUPS: { label: string; items: [string, string][] }[] = [
  { label: "Products", items: [
    ["Payouts", "/payouts"],
    ["Collections", "/collections"],
    ["UPI", "/upi"],
  ] },
  { label: "Solutions", items: [
    ["Use cases", "/use-cases"],
    ["Marketplace", "/marketplace"],
  ] },
  { label: "Developers", items: [
    ["Documentation", "/documentation"],
    ["Sandbox", "/sandbox"],
  ] },
  { label: "Company", items: [
    ["About", "/about"],
    ["Pricing", "/pricing"],
    ["Contact", "/contact"],
  ] },
];

export default function Nav({ dark = false, fluid = false, wide = false }: { dark?: boolean; fluid?: boolean; wide?: boolean }) {
  const root = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".nav-logo, .nav-group, .nav-actions > *", { opacity: 0, y: -14 });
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
            ".nav-group, .nav-actions > *",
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
    const away = (e: Event) => {
      if (!(e.target as Element).closest?.(".nav-group")) setOpen(null);
    };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(null); setMenu(false); } };
    const wide = () => window.innerWidth > 960 && setMenu(false);
    window.addEventListener("resize", wide);
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
      window.removeEventListener("resize", wide);
    };
  }, []);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y !== last) setOpen(null);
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
      className={`nav${dark ? " nav-dark" : ""}${fluid ? " nav-fluid" : ""}${wide ? " nav-wide" : ""}${scrolled || menu ? " scrolled" : ""}${hidden && !menu ? " hidden" : ""}${menu ? " menu-open" : ""}`}
    >
      <div className="wrap nav-inner">
        <a href="/" className="nav-logo">
          UNOPE
        </a>
        <nav className="nav-links" aria-label="Primary">
          {GROUPS.map((g) => (
            <div
              key={g.label}
              className={`nav-group${open === g.label ? " open" : ""}`}
              onMouseEnter={() => setOpen(g.label)}
              onMouseLeave={() => setOpen(null)}
            >
              <button
                type="button"
                className="nav-trigger"
                aria-expanded={open === g.label}
                aria-haspopup="true"
                onClick={() => setOpen(open === g.label ? null : g.label)}
              >
                {g.label}
                <i className="nav-chev" aria-hidden />
              </button>
              <div className="nav-menu">
                <div className="nav-menu-in">
                  {g.items.map(([label, href]) => (
                    <a key={label} href={href}>
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </nav>
        <div className="nav-actions">
          <a href="/#waitlist" className="login">
            Log in
          </a>
          <a href="/#waitlist" className="btn btn-primary">
            Get started
          </a>
          <button
            type="button"
            className="nav-burger"
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            onClick={() => setMenu((m) => !m)}
          >
            <i /><i />
          </button>
        </div>
        <span className="nav-hair" />
      </div>
      <div className="nav-drawer" aria-hidden={!menu}>
        {GROUPS.map((g) => (
          <div className="nd-group" key={g.label}>
            <p>{g.label}</p>
            {g.items.map(([label, href]) => (
              <a key={label} href={href} tabIndex={menu ? 0 : -1} onClick={() => setMenu(false)}>{label}</a>
            ))}
          </div>
        ))}
        <a href="/#waitlist" className="btn btn-primary nd-cta" tabIndex={menu ? 0 : -1} onClick={() => setMenu(false)}>Get started</a>
      </div>
    </header>
  );
}
