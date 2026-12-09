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
  primaryHref = "/#waitlist",
  secondaryHref = "/#faq",
}: {
  primary: string;
  secondary: string;
  center?: boolean;
  primaryHref?: string;
  secondaryHref?: string;
}) {
  return (
    <div className={`pp-actions${center ? " center" : ""}`} data-reveal>
      <Link href={primaryHref} className="btn btn-primary">
        {primary}
      </Link>
      <Link href={secondaryHref} className="btn pp-ghost">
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

export { default as Closing } from "./Closing";
