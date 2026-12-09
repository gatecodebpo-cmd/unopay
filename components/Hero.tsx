"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, onIntro, prefersReducedMotion } from "@/lib/gsap";
import PaymentCard from "./PaymentCard";
import { DESKTOP, MOBILE } from "@/lib/story";

const NOTE = "Private banking designed for calm minds and modern lifestyles.".split(" ");

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduce = prefersReducedMotion();
    const el = root.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      if (reduce) return;

      gsap.set(".h-line > span", { yPercent: 115 });
      gsap.set(".h-fade", { opacity: 0, y: 26 });
      gsap.set(".hero-note .w", { opacity: 0, y: 10, filter: "blur(8px)" });
      gsap.set(".hero-card-in", {
        opacity: 0,
        scale: 0.3,
        y: -140,
        x: -120,
        rotateY: 85,
        rotateX: 25,
        rotateZ: -35,
        filter: "blur(10px)",
      });
      gsap.set(".hero-bg img", { scale: 1.12 });
      gsap.set(".hero-mist", { opacity: 0 });

      // ---- entrance ----
      const play = () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.to(".hero-bg img", { scale: 1, duration: 2.4, ease: "power2.out" }, 0)
          .to(".hero-mist", { opacity: 1, duration: 1.6 }, 0)
          .to(".hero-note .w", { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.9, stagger: 0.06 }, 0.5)
          .to(
            ".hero-card-in",
            {
              opacity: 1,
              scale: 1,
              y: 0,
              x: 0,
              rotateY: 0,
              rotateX: 0,
              rotateZ: 0,
              filter: "blur(0px)",
              duration: 1.8,
              ease: "expo.out",
            },
            0.35,
          )
          .to(".h-fade.pill-wrap", { opacity: 1, y: 0, duration: 0.8 }, 0.6)
          .to(".h-line > span", { yPercent: 0, duration: 1.15, stagger: 0.14, ease: "power4.out" }, 0.75)
          .to(".h-fade:not(.pill-wrap)", { opacity: 1, y: 0, duration: 0.9, stagger: 0.12 }, 1.35);

        // idle float + shine, started after entrance
        tl.add(() => {
          gsap.to(".hero-card-float", {
            y: -14,
            duration: 3.2,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          });
          gsap.fromTo(
            ".pcard-shine",
            { xPercent: -120 },
            { xPercent: 140, duration: 2.2, ease: "power2.inOut", repeat: -1, repeatDelay: 3.5 },
          );
        }, 2.2);
      };
      const off = onIntro(() => ctx.add(play));

      // ---- pointer tilt on the card ----
      const tiltX = gsap.quickTo(".hero-card-float", "rotateY", { duration: 0.8, ease: "power3" });
      const tiltY = gsap.quickTo(".hero-card-float", "rotateX", { duration: 0.8, ease: "power3" });
      const move = (e: PointerEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        tiltX(nx * 22);
        tiltY(-ny * 18);
      };
      window.addEventListener("pointermove", move);

      // ---- scroll story: the page pins while the card travels (roomy desktop screens only) ----
      const mm = gsap.matchMedia();
      mm.add(DESKTOP, () => {
        const st = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => `+=${Math.round(window.innerHeight * 1.4)}`,
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
          defaults: { ease: "none" },
        });
        const card = el.querySelector<HTMLElement>(".hero-card-in")!;
        const toCenter = () => el.clientWidth / 2 - (card.offsetLeft + card.offsetWidth / 2);
        st
          // phase 1 — copy lifts away, card glides to centre and grows
          .to(".hero-msg", { y: -80, opacity: 0, ease: "power1.in", duration: 0.8 }, 0)
          .to(".hero-note", { y: -50, opacity: 0, duration: 0.6 }, 0)
          .to(".hero-card-pos", { x: () => toCenter(), scale: 1.45, rotateZ: 6, ease: "power2.inOut", duration: 1 }, 0)
          .to(".hero-bg img", { yPercent: 6, scale: 1.1, duration: 2 }, 0)
          // phase 2 — the card tips edge-on and falls through the page
          .to(".hero-card-pos", { y: 620, rotateY: -84, rotateX: 22, scale: 0.9, opacity: 0, ease: "power2.in", duration: 1 }, 1)
          .to(".hero-mist", { opacity: 0.0, duration: 1 }, 1);
      });

      // phones/tablets: the card rests faintly behind the copy; on scroll the copy fades and the card pops forward
      mm.add(MOBILE, () => {
        gsap.set(".hero-card-float", { opacity: 0.1 });
        gsap.set(".hero-card-pos", { y: 90, scale: 0.85 });
        const st = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => `+=${Math.round(window.innerHeight * 1.5)}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
          defaults: { ease: "none" },
        });
        st
          .to(".hero-msg", { y: -60, opacity: 0, ease: "power1.in", duration: 0.8 }, 0)
          // the card slowly rises out of the haze and comes into focus
          .to(".hero-card-float", { opacity: 1, ease: "power1.inOut", duration: 1.3 }, 0.1)
          .to(".hero-card-pos", { y: 0, scale: 1.1, rotateZ: 6, ease: "power2.inOut", duration: 1.4 }, 0)
          .to(".hero-bg img", { yPercent: 6, scale: 1.1, duration: 2.6 }, 0)
          // then it tips edge-on and falls away, as on desktop
          .to(".hero-card-pos", { y: 520, rotateY: -84, rotateX: 22, scale: 1.1, opacity: 0, ease: "power2.in", duration: 1 }, 1.6)
          .to(".hero-mist", { opacity: 0, duration: 1 }, 1.6);
        return () => { gsap.set(".hero-card-float", { clearProps: "opacity" }); gsap.set(".hero-card-pos", { clearProps: "all" }); };
      });


      return () => {
        off();
        mm.revert();
        window.removeEventListener("pointermove", move);
      };
    }, el);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero-bg">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/ui/landscape.png" alt="" />
        <div className="hero-mist" />
      </div>
      <div className="hero-wash" aria-hidden />

      <div className="wrap hero-inner">
        <p className="hero-note">
          {NOTE.map((w, i) => (
            <span key={i} className="w">
              {w}
              {i < NOTE.length - 1 ? " " : ""}
            </span>
          ))}
        </p>

        <div className="hero-msg">
          <div className="h-fade pill-wrap">
            <span className="pill">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/ui/olive-dot.svg" alt="" />
              Digital banking for modern life
            </span>
          </div>
          <h1 className="hero-title">
            <span className="mask h-line">
              <span>Money that feels</span>
            </span>
            <span className="mask h-line l2">
              <span>invisible.</span>
            </span>
          </h1>
          <div className="hero-details">
            <p className="intro h-fade">
              UNOPE is a private banking app that handles your everyday spending, transfers, and
              savings with clear fees and no clutter. Set up in minutes.
            </p>
            <div className="hero-actions h-fade">
              <a href="#waitlist" className="btn btn-primary">
                Open your account
              </a>
              <a href="#features" className="btn btn-outline">
                See how it works
              </a>
            </div>
            <p className="legal h-fade">
              Banking services provided by [Licensed Bank Partner]. Eligibility and terms apply.
            </p>
          </div>
        </div>
      </div>

      <div className="hero-card-in" aria-hidden>
        <div className="hero-card-pos">
          <div className="hero-card-float">
            <div className="hero-card-tilt">
              <PaymentCard shine />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
