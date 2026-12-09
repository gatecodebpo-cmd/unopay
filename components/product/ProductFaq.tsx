"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

const ITEMS: [string, string][] = [
  ["What can I build with UNOPE?", "Use our APIs to collect payments, send payouts and connect banking workflows to your product. Start with one use case and add more as your business grows."],
  ["Who is UNOPE built for?", "Startups and fintechs, platforms and marketplaces, and SaaS and tech companies that want to embed collections, payouts and open banking into their product."],
  ["Can I test the APIs before going live?", "Yes. Connect your workflows in the sandbox and test them before you go live."],
  ["How do I get started with pricing and onboarding?", "Talk to our team. We'll help you find the APIs that fit your product and get launch-ready."],
];

export default function ProductFaq({ items = ITEMS }: { items?: [string, string][] }) {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(0);
  const mounted = useRef(false);

  useEffect(() => {
    root.current?.querySelectorAll<HTMLElement>(".acc-a").forEach((a, i) => {
      const o = open === i;
      if (!mounted.current) gsap.set(a, { height: o ? "auto" : 0, opacity: o ? 1 : 0 });
      else gsap.to(a, { height: o ? "auto" : 0, opacity: o ? 1 : 0, duration: o ? 0.7 : 0.5, ease: "power3.inOut", overwrite: true });
    });
    mounted.current = true;
  }, [open]);

  return (
    <div className="acc pp-acc" ref={root} data-group>
      {items.map(([q, a], i) => (
        <div className={`acc-row${open === i ? " open" : ""}`} key={q}>
          <button className="acc-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
            <span>{q}</span>
            <span className="acc-icon" />
          </button>
          <div className="acc-a">
            <p>{a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
