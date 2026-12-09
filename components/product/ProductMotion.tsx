"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";


/** Scroll-driven motion for the product pages. Driven entirely by data-* attributes in the markup. */
export default function ProductMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>("main.pp");
    if (!root) return;
    const unhide = () => root.classList.remove("pp-pre");
    if (prefersReducedMotion()) { unhide(); return; }
    const q = <T extends HTMLElement>(sel: string, scope: ParentNode = root) =>
      gsap.utils.toArray<T>(sel, scope);

    // Card grids tell their story with the scroll: cards arrive one after another from the side
    // they sit on (left column from the left, right column from the right, middle rises).
    root.querySelectorAll<HTMLElement>(".xp-cards, .pp-duo, .pp-grid2, .dc-errs").forEach((grid) => {
      if (grid.closest("[data-hero]")) return;
      const kids = Array.from(grid.children) as HTMLElement[];
      if (kids.length < 2) return;
      grid.removeAttribute("data-group");
      const gr = grid.getBoundingClientRect();
      kids.forEach((c) => {
        const r = c.getBoundingClientRect();
        const mid = gr.width ? (r.left + r.width / 2 - gr.left) / gr.width : 0.5;
        c.setAttribute("data-step", "");
        c.setAttribute("data-from", mid < 0.34 ? "left" : mid > 0.66 ? "right" : "up");
      });
    });

    // ---------------------------------------------------------------
    // Always on: hero choreography + ambient loops
    // ---------------------------------------------------------------
    const base = gsap.context(() => {
      const hero = root.querySelector<HTMLElement>("[data-hero]");
      if (hero) {
        const tl = gsap.timeline({ delay: 0.1, defaults: { ease: "power3.out" } });
        tl.from(hero.querySelectorAll("[data-title] .tw > span"), { yPercent: 115, duration: 1.1, stagger: 0.09, ease: "power4.out" }, 0)
          .from(hero.querySelectorAll("[data-reveal]"), { opacity: 0, y: 26, duration: 0.9, stagger: 0.12 }, 0.35)
          .from(hero.querySelectorAll("[data-pop]"), { opacity: 0, y: 50, scale: 0.92, duration: 1.1, stagger: 0.15, ease: "power4.out" }, 0.3);
      }
      unhide();

      // receipt: count-up and lifecycle highlighter
      q("[data-count]").forEach((el) => {
        const end = parseFloat(el.dataset.count ?? "0");
        const o = { v: 0 };
        const fmt = new Intl.NumberFormat("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        el.textContent = "₹" + fmt.format(0);
        gsap.to(o, {
          v: end,
          duration: 2.4,
          delay: 0.9,
          ease: "power3.out",
          onUpdate: () => (el.textContent = "₹" + fmt.format(o.v)),
        });
      });
      const life = q(".life span.st");
      if (life.length) {
        const tl = gsap.timeline({ repeat: -1, delay: 1.2 });
        life.forEach((s, i) => {
          tl.to(s, { color: "#252e20", backgroundColor: "#dfe7ba", duration: 0.35 }, i * 1.1)
            .to(s, { color: "#6b6f60", backgroundColor: "rgba(223,231,186,0)", duration: 0.35 }, i * 1.1 + 1.0);
        });
        tl.to({}, { duration: 0.4 });
        gsap.fromTo(".life .ar", { x: -4, opacity: 0.4 }, { x: 4, opacity: 1, duration: 0.8, repeat: -1, yoyo: true, stagger: 0.2, ease: "sine.inOut" });
      }

      // UPI QR: modules draw in, scan beam sweeps, event pill pops
      const qr = root.querySelector<HTMLElement>(".qr");
      if (qr) {
        gsap.from(".qr i", { scaleX: 0, transformOrigin: "0 50%", duration: 0.6, stagger: { each: 0.018, from: "start" }, ease: "power2.out", delay: 0.7 });
        gsap.fromTo(".qr-scan", { y: 0, opacity: 0 }, { y: () => qr.offsetHeight - 4, opacity: 1, duration: 2.4, repeat: -1, repeatDelay: 1.2, ease: "sine.inOut", delay: 2.2 });
        gsap.from(".qr-pill", { opacity: 0, y: 18, scale: 0.8, duration: 0.8, delay: 2.4, ease: "back.out(2)" });
        gsap.to(".qr-pill .live", { opacity: 0.25, duration: 0.7, repeat: -1, yoyo: true, ease: "sine.inOut" });
      }

      // Payouts hero: rails glow in sequence, packet travels the line
      const rails = q(".rail-chip");
      if (rails.length) {
        gsap.from(rails, { opacity: 0, y: 22, duration: 0.8, stagger: 0.12, delay: 1.1, ease: "power3.out" });
        gsap.fromTo(".rail-packet", { left: "0%", opacity: 0 }, { left: "100%", opacity: 1, duration: 3.2, repeat: -1, ease: "none", delay: 1.6 });
        const tl = gsap.timeline({ repeat: -1, delay: 1.6 });
        rails.forEach((r, i) => {
          tl.to(r, { backgroundColor: "#dde4bd", borderColor: "#b8c95a", duration: 0.3 }, i * 0.8)
            .to(r, { backgroundColor: "rgba(252,251,247,0)", borderColor: "#dcddd0", duration: 0.5 }, i * 0.8 + 0.7);
        });
      }

      // gentle parallax on decorative layers
      q("[data-parallax]").forEach((el) => {
        const k = parseFloat(el.dataset.parallax ?? "0.15");
        gsap.fromTo(el, { yPercent: -k * 100 }, {
          yPercent: k * 100,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    }, root);

    // ---------------------------------------------------------------
    // Scroll reveals (everything not inside a pinned story)
    // ---------------------------------------------------------------
    // Text reveals play once when they enter (no scrub, no replay, no flicker).
    const ok = (el: Element) => !el.closest("[data-hero]");
    const reveals = () => {
      q("[data-title]").filter(ok).forEach((t) => {
        gsap.from(t.querySelectorAll(".tw > span"), {
          yPercent: 115, duration: 1.1, stagger: 0.08, ease: "power4.out",
          scrollTrigger: { trigger: t, start: "top 90%", once: true },
        });
      });
      q("[data-reveal]").filter(ok).forEach((el) => {
        gsap.from(el, {
          opacity: 0, y: 30, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });
      // whole-number count-up (About page facts)
      q("[data-num]").forEach((el) => {
        const end = parseInt(el.dataset.num ?? "0", 10);
        const o = { v: 0 };
        el.textContent = "0";
        gsap.to(o, {
          v: end, duration: 1.6, ease: "power3.out",
          onUpdate: () => (el.textContent = String(Math.round(o.v))),
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });
      q("[data-group]").filter(ok).forEach((g) => {
        gsap.from(Array.from(g.children), {
          opacity: 0, y: 36, duration: 0.9, stagger: 0.12, ease: "power3.out",
          scrollTrigger: { trigger: g, start: "top 88%", once: true },
        });
      });
    };

    // ---------------------------------------------------------------
    // One continuous scroll: everything below the hero is scroll-linked,
    // nothing pins or stops the page.
    // ---------------------------------------------------------------
    const flow = gsap.context(() => {
      reveals();
      // cards / rows of one block arrive one after another as you scroll through it
      const parents = Array.from(new Set(q("[data-step]").map((el) => el.parentElement!)));
      parents.forEach((par) => {
        const items = q<HTMLElement>(":scope > [data-step]", par);
        if (!items.length) return;
        const tl = gsap.timeline({
          defaults: { ease: "power2.out" },
          scrollTrigger: { trigger: par, start: "top 88%", end: "bottom 58%", scrub: 1 },
        });
        items.forEach((el, i) => {
          const f = el.dataset.from ?? "up";
          tl.from(el, {
            opacity: 0,
            x: f === "left" ? -90 : f === "right" ? 90 : 0,
            y: f === "up" ? 60 : 0,
            scale: f === "up" ? 0.95 : 1,
            duration: 1,
          }, i * 0.8);
          // a connecting arrow appears right after its card has landed, before the next card starts
          const ar = el.querySelector<HTMLElement>(":scope > .arrow");
          if (ar) tl.from(ar, { opacity: 0, duration: 0.35, ease: "none" }, i * 0.8 + 0.85);
        });
        q("[data-line]", par).forEach((l) =>
          tl.fromTo(l, { scaleY: 0 }, { scaleY: 1, duration: items.length * 0.8 + 0.2, ease: "none", transformOrigin: "50% 0%" }, 0),
        );
      });
    }, root);

    // positions shift when fonts/images settle: re-measure so triggers stay accurate
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    const t1 = window.setTimeout(refresh, 600);
    const t2 = window.setTimeout(refresh, 1800);

    return () => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      flow.revert();
      base.revert();
    };
  }, []);

  return null;
}
