import Link from "next/link";
import Image from "next/image";
import { EMAIL, MAP_URL, type Content } from "@/lib/content";
import { LogoMark } from "./logo";

const mail = `mailto:${EMAIL}`;
type Vars = React.CSSProperties & Record<`--${string}`, string>;

// Pixel sizes of the rendered chrome icons in public/3d.
const SIZE: Record<string, [number, number]> = {
  "/3d/freekonomist.webp": [580, 720],
  "/3d/brainax.webp": [720, 572],
  "/3d/perpetuas.webp": [544, 720],
  "/3d/online.webp": [720, 467],
  "/3d/physical.webp": [720, 681],
};

function Arrow() {
  return (
    <svg viewBox="0 0 12 12" aria-hidden className="arrow">
      <path d="M3 9l6-6M4 3h5v5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Wordmark() {
  return (
    <span className="wordmark">
      <LogoMark className="wordmark-mark" />
      <span className="wordmark-text">
        YOOMP<span>group</span>
      </span>
    </span>
  );
}

export function Site({ t }: { t: Content }) {
  const brands = t.brandList;
  const ru = t.locale === "ru";
  return (
    <>
      <a className="skip" href="#main">
        {ru ? "К содержанию" : "Skip to content"}
      </a>

      <header className="top">
        <Link href={ru ? "/ru" : "/"} aria-label="YOOMP Group">
          <Wordmark />
        </Link>
        <nav className="pill-nav" aria-label={ru ? "Разделы" : "Sections"}>
          <a href="#brands">{t.nav.brands}</a>
          <a href="#how">{t.nav.how}</a>
          <a href="#vision">{ru ? "Видение" : "Vision"}</a>
          <a href="#company">{t.nav.company}</a>
        </nav>
        <div className="top-actions">
          <Link className="lang" href={t.nav.switchHref} hrefLang={ru ? "en" : "ru"} aria-label={t.nav.switchLabel}>
            {t.nav.switchTo}
          </Link>
          <a className="btn btn-chrome btn-sm" href={mail}>
            {t.nav.contact}
          </a>
        </div>
      </header>

      <main id="main">
        {/* Hero: the chrome infinity, headline, the three brands under it */}
        <section className="hero">
          <div className="hero-glow" aria-hidden />
          <p className="eyebrow">{ru ? "YOOMP Group · Венчурная студия · Лондон" : "YOOMP Group · Venture studio · London"}</p>
          <Image className="hero-mark" src="/3d/yoomp.webp" alt="" width={1200} height={634} priority sizes="(max-width: 700px) 86vw, 620px" />
          <h1 className="chrome-text">{t.hero.title}</h1>
          <p className="lead">{t.hero.lead}</p>
          <div className="actions">
            <a className="btn btn-chrome" href="#brands">
              {t.hero.primary}
            </a>
            <a className="btn btn-ghost" href={mail}>
              {t.hero.secondary}
            </a>
          </div>
          <ul className="hero-brands" aria-label={t.hero.ladderLabel}>
            {brands.map((b) => (
              <li key={b.id}>
                <a href={`#${b.id}`}>
                  <Image src={b.icon} alt="" width={SIZE[b.icon][0]} height={SIZE[b.icon][1]} sizes="48px" />
                  <span>
                    <strong>{b.name}</strong>
                    <small>{b.line}</small>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Brands */}
        <section id="brands" className="section wrap" aria-labelledby="brands-title">
          <div className="section-head">
            <p className="kicker">01 · {t.nav.brands}</p>
            <h2 id="brands-title" className="chrome-text">
              {t.brands.title}
            </h2>
            <p>{t.brands.lead}</p>
          </div>
          <ul className="brand-list">
            {brands.map((b, i) => (
              <li key={b.id} id={b.id} className="brand-card" style={{ "--c": b.color } as Vars}>
                <div className="brand-art">
                  <span className="brand-index" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <Image src={b.icon} alt={`${b.name} logo`} width={SIZE[b.icon][0]} height={SIZE[b.icon][1]} sizes="(max-width: 860px) 56vw, 300px" />
                </div>
                <div className="brand-body">
                  <p className="brand-role">
                    <span className="dot" aria-hidden />
                    {b.role} · {b.domain}
                  </p>
                  <h3>{b.name}</h3>
                  <p className="brand-line">{b.line}</p>
                  <p className="brand-about">{b.about}</p>
                  <ul className="facts">
                    {b.facts.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <a className="btn btn-ghost" href={b.url} target="_blank" rel="noopener">
                    {b.visit}
                    <Arrow />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* How the brands feed each other */}
        <section className="section wrap" aria-labelledby="fly-title">
          <div className="section-head">
            <p className="kicker">02 · {ru ? "Связка" : "Flywheel"}</p>
            <h2 id="fly-title" className="chrome-text">
              {t.flywheel.title}
            </h2>
            <p>{t.flywheel.lead}</p>
          </div>
          <ol className="fly">
            {t.flywheel.links.map((l) => {
              const from = brands.find((b) => b.name === l.from)!;
              const to = brands.find((b) => b.name === l.to)!;
              return (
                <li key={l.from} className="panel">
                  <p className="fly-route">
                    <span style={{ "--c": from.color } as Vars}>{from.name}</span>
                    <svg viewBox="0 0 40 12" aria-hidden>
                      <path d="M0 6h36M31 1l6 5-6 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span style={{ "--c": to.color } as Vars}>{to.name}</span>
                  </p>
                  <p>{l.text}</p>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Directions: online now, physical next */}
        <section className="section wrap" aria-labelledby="dir-title">
          <div className="section-head">
            <p className="kicker">03 · {ru ? "Направления" : "Directions"}</p>
            <h2 id="dir-title" className="chrome-text">
              {t.directions.title}
            </h2>
            <p>{t.directions.lead}</p>
          </div>
          <ul className="directions">
            {t.directions.items.map((d) => {
              const src = `/3d/${d.id}.webp`;
              return (
                <li key={d.id} className="panel direction">
                  <Image src={src} alt="" width={SIZE[src][0]} height={SIZE[src][1]} sizes="(max-width: 860px) 50vw, 240px" />
                  <div>
                    <p className={`status ${d.soon ? "status-soon" : "status-live"}`}>{d.status}</p>
                    <h3>{d.name}</h3>
                    <p>{d.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Process */}
        <section id="how" className="section wrap" aria-labelledby="how-title">
          <div className="section-head">
            <p className="kicker">04 · {t.nav.how}</p>
            <h2 id="how-title" className="chrome-text">
              {t.how.title}
            </h2>
          </div>
          <ol className="how">
            {t.how.steps.map((s, i) => (
              <li key={s.title} className="panel">
                <span className="how-n chrome-text" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Vision */}
        <section id="vision" className="section wrap vision" aria-labelledby="vision-title">
          <p className="kicker" id="vision-title">
            05 · {t.vision.title}
          </p>
          <p className="vision-statement chrome-text">{t.vision.statement}</p>
          <ul className="vision-points">
            {t.vision.points.map((p) => (
              <li key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Company and address */}
        <section id="company" className="section wrap" aria-labelledby="company-title">
          <div className="office panel">
            <div>
              <p className="kicker">06 · {t.office.title}</p>
              <h2 id="company-title" className="city chrome-text">
                {t.office.city}
              </h2>
              <address>{t.company.rows[2].value}</address>
              <a className="btn btn-ghost" href={MAP_URL} target="_blank" rel="noopener">
                {t.office.mapLabel}
                <Arrow />
              </a>
            </div>
            <div className="office-legal">
              <h3>{t.company.title}</h3>
              <p>{t.company.lead}</p>
              <dl className="legal">
                {t.company.rows.map((r) => (
                  <div key={r.label}>
                    <dt>{r.label}</dt>
                    <dd>{r.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="contact wrap" aria-labelledby="contact-title">
          <LogoMark className="contact-mark" />
          <h2 id="contact-title" className="chrome-text">
            {t.contact.title}
          </h2>
          <p>{t.contact.lead}</p>
          <a className="btn btn-chrome btn-lg" href={mail}>
            {t.contact.cta}
          </a>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot-in">
          <Wordmark />
          <p>
            © 2026 YOOMP LTD. {t.footer.rights} {t.company.rows[1].label} {t.company.rows[1].value}. {t.company.rows[2].value}.
          </p>
        </div>
      </footer>
    </>
  );
}
