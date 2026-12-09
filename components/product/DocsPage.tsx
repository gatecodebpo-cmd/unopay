import Link from "next/link";
import DocsLink from "@/components/product/DocsLink";
import { Closing, Title } from "@/components/product/ui";
import DocsSpy from "@/components/product/DocsSpy";
import ProductMotion from "@/components/product/ProductMotion";
import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { GUIDES, type Block, type Guide, type Rows } from "@/lib/docs";

const href = (g: Guide) => (g.slug === "getting-started" ? "/documentation" : `/documentation/${g.slug}`);

const Box = ({ label, rows, id }: { label: string; rows: Rows; id?: string }) => (
  <div className="dc-box" id={id}>
    <p className="dc-cap" data-reveal>{label}</p>
    <div className="dc-rows">
      {rows.map(([k, v]) => (
        <div className="dc-row" data-step data-from="left" key={k}>
          <b>{k}</b>
          <span>{v}</span>
        </div>
      ))}
    </div>
  </div>
);

const Note = ({ title, text }: { title: string; text: string }) => (
  <div className="dc-note" data-reveal>
    <b>{title}</b>
    <span>{text}</span>
  </div>
);

function Render({ b }: { b: Block }) {
  switch (b.t) {
    case "p": return <p data-reveal>{b.text}</p>;
    case "btn": return <Link href="/#waitlist" className="btn btn-primary dc-btn" data-reveal>{b.text}</Link>;
    case "box": return <Box label={b.label} rows={b.rows} id={b.id} />;
    case "note": return <Note title={b.title} text={b.text} />;
    case "cards": return (
      <div className="dc-errs" data-group>
        {b.items.map(([t, x]) => <div className="dc-err" key={t}><h4>{t}</h4><p>{x}</p></div>)}
      </div>
    );
    case "refs": return <div className="dc-refs" data-group>{b.items.map((r) => <span key={r}>{r}</span>)}</div>;
  }
}

export default function DocsPage({ guide }: { guide: Guide }) {
  const toc: [string, string][] = [];
  guide.sections.forEach((s, i) => {
    toc.push([s.id, `0${i + 1}  ${s.title}`]);
    if (s.sub) toc.push(s.sub);
  });
  const authSubs = ["Payouts API", "Collections API", "UPI API"];
  const authAnchors = ["a5", "a6", "a7"];
  return (
    <>
      <SmoothScroll />
      <Nav fluid />
      <main className="pp pp-pre pp-docs">
        <section className="pp-hero center dc-hero" data-hero>
          <div className="dc-hero-bg" aria-hidden data-parallax="0.08">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/ui/docs-hero.png" alt="" />
          </div>
          <div className="dc-hero-in">
            <Title tag="h1" a="Less friction." b="More building." br className="center xl" />
            <p className="pp-sub" data-reveal>
              Start with credentials. Make a request. Connect the events. Explore how Payouts, Collections and UPI fit your product.
            </p>
            <div className="pp-actions center" data-reveal>
              <Link href="/#waitlist" className="btn btn-primary">Get Started</Link>
              <Link href="/sandbox" className="btn dc-outline">Request sandbox access</Link>
            </div>
          </div>
        </section>

        <section className="dc-guide">
          <div className="dc-cols">
            <aside className="dc-side">
              <div className="dc-search" data-reveal>
                <span>Payouts API</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/ui/search.svg" alt="" width={16} height={16} />
              </div>
              <p className="dc-label" data-reveal>GUIDES</p>
              <nav className="dc-nav" data-group>
                {GUIDES.map((g) => (
                  <div key={g.slug}>
                    <DocsLink href={href(g)} className={g.slug === guide.slug ? "on" : ""}>{g.nav}</DocsLink>
                    {g.slug === "authentication" && (
                      <div className="sub">
                        {authSubs.map((s, i) => (
                          <Link key={s} href={`/documentation/authentication#${authAnchors[i]}`}>{s}</Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </nav>
            </aside>

            <article className="dc-article">
              <header className="dc-head">
                <p className="dc-crumb" data-reveal>Developers / Guides / {guide.nav}</p>
                <Title a={guide.a} b={guide.b} />
                <p className="dc-lead" data-reveal>{guide.lead}</p>
                <Note title={guide.note[0]} text={guide.note[1]} />
              </header>
              {guide.sections.map((s, i) => (
                <section className="dc-sec" id={s.id} key={s.id}>
                  <h3 data-reveal>{`${i + 1}. ${s.title}`}</h3>
                  {s.blocks.map((b, k) => <Render b={b} key={k} />)}
                </section>
              ))}
            </article>

            <aside className="dc-toc-wrap">
              <p className="dc-label" data-reveal>ON THIS PAGE</p>
              <nav className="dc-toc" data-group>
                {toc.map(([id, t], i) => (
                  <a href={`#${id}`} className={i === 0 ? "on" : ""} key={id}>{t}</a>
                ))}
              </nav>
            </aside>
          </div>
        </section>
        <Closing a="Less friction." b="More building." sub="Request a sandbox workspace, make your first request and bring your questions to the conversation." secondary="Request sandbox access" secondaryHref="/sandbox" />
      </main>
      <Footer />
      <ProductMotion />
      <DocsSpy />
    </>
  );
}
