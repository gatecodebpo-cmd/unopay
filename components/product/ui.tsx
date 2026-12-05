import { Fragment, type ReactNode } from "react";
import Link from "next/link";

/** Headline with a plain part and an italic part; every word sits in a mask for the reveal. */
export function Title({
  a,
  b,
  className = "",
  tag: Tag = "h2",
  br = false,
}: {
  a?: string;
  b?: string;
  className?: string;
  tag?: "h1" | "h2";
  br?: boolean;
}) {
  const words = (t: string, em: boolean) =>
    t.split(" ").map((w, i) => (
      <Fragment key={`${em}${i}`}>
        <span className="tw">
          <span>{em ? <em>{w}</em> : w}</span>
        </span>{" "}
      </Fragment>
    ));
  return (
    <Tag className={`pp-title ${className}`} data-title>
      {a && words(a, false)}
      {br && <br />}
      {b && words(b, true)}
    </Tag>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="pp-eyebrow" data-reveal>
      {children}
    </p>
  );
}

export function Actions({
  primary,
  secondary,
  center,
}: {
  primary: string;
  secondary: string;
  center?: boolean;
}) {
  return (
    <div className={`pp-actions${center ? " center" : ""}`} data-reveal>
      <Link href="/#waitlist" className="btn btn-primary">
        {primary}
      </Link>
      <Link href="/#faq" className="btn pp-ghost">
        {secondary}
      </Link>
    </div>
  );
}

export function PriceTable({
  head,
  rows,
  cols = 2,
}: {
  head: string[];
  rows: string[][];
  cols?: number;
}) {
  return (
    <div className="pp-table" data-group style={{ ["--cols" as string]: cols }}>
      <div className="pp-tr head">
        {head.map((h) => (
          <span key={h}>{h}</span>
        ))}
      </div>
      {rows.map((r, i) => (
        <div className="pp-tr" key={i}>
          {r.map((c, j) => (
            <span key={j} className={j === 0 ? "k" : ""}>
              {c}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export function Closing({
  a = "Big ideas deserve",
  b = "a better foundation.",
  sub = "Let's build your next financial experience, together.",
}: { a?: string; b?: string; sub?: string } = {}) {
  return (
    <section className="pp-closing">
      <div className="pp-closing-bg" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/ui/landscape.png" alt="" data-parallax="0.05" />
        <span />
      </div>
      <div className="pp-closing-in">
        <p className="pp-eyebrow center" data-reveal>
          BUILD WHAT&apos;S NEXT
        </p>
        <Title a={a} b={b} className="center" />
        <p className="pp-sub" data-reveal>
          {sub}
        </p>
        <div className="pp-actions center" data-reveal>
          <Link href="/#waitlist" className="btn btn-primary">
            Get Started
          </Link>
          <Link href="/#faq" className="btn pp-ghost">
            Or explore the documentation ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
