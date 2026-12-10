import Link from "next/link";
import Image from "next/image";
import { EMAIL, MAP_URL, type Content } from "@/lib/content";
import { LogoMark } from "./logo";
import { Stars } from "./sky";

const mail = `mailto:${EMAIL}`;
type Vars = React.CSSProperties & Record<`--${string}`, string>;

export function Site({ t }: { t: Content }) {
  const brands = t.brandList;
  const ru = t.locale === "ru";
  return (
    <>
      <a className="skip" href="#main">
        {ru ? "К содержанию" : "Skip to content"}
      </a>

      <header className="top">
        <Link href={ru ? "/ru" : "/"} className="brand" aria-label="YOOMP Group">
          <LogoMark className="brand-mark" />
          <span className="brand-word">
            yoomp<span className="brand-group">group</span>
          </span>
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
          <a className="btn btn-light btn-sm" href={mail}>
            {t.nav.contact}
          </a>
        </div>
      </header>

      <main id="main">
        {/* Hero: the logo as a 3D object over a planet horizon, brands orbiting it */}
        <section className="hero">
          <Stars count={180} seed={11} />
          <div className="horizon" aria-hidden />
          <div className="hero-stage" aria-hidden>
            <Image className="hero-ladder" src="/3d/yoomp.webp" alt="" width={900} height={810} priority />
            <Image className="orbit-icon oi-1" src={brands[0].icon} alt="" width={180} height={172} />
            <Image className="orbit-icon oi-2" src={brands[1].icon} alt="" width={130} height={184} />
            <Image className="orbit-icon oi-3" src={brands[2].icon} alt="" width={220} height={119} />
          </div>
          <div className="hero-copy">
            <h1>{t.hero.title}</h1>
            <p className="lead">{t.hero.lead}</p>
            <div className="actions">
              <a className="btn btn-light" href="#brands">
                {t.hero.primary}
              </a>
              <a className="btn btn-ghost" href={mail}>
                {t.hero.secondary}
              </a>
            </div>
          </div>
          <div className="hero-foot">
            <span className="scroll-hint">
              <svg viewBox="0 0 12 16" aria-hidden>
                <path d="M6 1v13M1 9l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {t.scrollHint}
            </span>
            <span className="live">
              <span className="live-dot" aria-hidden />
              {t.liveCount}
            </span>
          </div>
        </section>

        {/* Directions: online now, physical next */}
        <section className="section wrap" aria-labelledby="dir-title">
          <div className="section-head">
            <h2 id="dir-title">{t.directions.title}</h2>
            <p>{t.directions.lead}</p>
          </div>
          <ul className="directions">
            {t.directions.items.map((d) => (
              <li key={d.id} className={`direction ${d.soon ? "is-soon" : ""}`}>
                <div className="direction-art">
                  <Image src={`/3d/${d.id}.webp`} alt="" width={900} height={800} sizes="(max-width: 800px) 70vw, 30vw" />
                </div>
                <div className="direction-body">
                  <p className={`status ${d.soon ? "status-soon" : "status-live"}`}>{d.status}</p>
                  <h3>{d.name}</h3>
                  <p>{d.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Brands */}
        <section id="brands" className="section wrap" aria-labelledby="brands-title">
          <div className="section-head">
            <h2 id="brands-title">{t.brands.title}</h2>
            <p>{t.brands.lead}</p>
          </div>
          <ul className="brand-list">
            {brands.map((b, i) => (
              <li key={b.id} className="brand-item" style={{ "--c": b.color } as Vars}>
                <div className="brand-art">
                  <div className="glow" aria-hidden />
                  <Image src={b.icon} alt={`${b.name} 3D mark`} width={900} height={900} sizes="(max-width: 800px) 70vw, 34vw" />
                </div>
                <div className="brand-body">
                  <p className="brand-meta">
                    <span className="count">
                      {String(i + 1).padStart(2, "0")} / {String(brands.length).padStart(2, "0")}
                    </span>
                    <span className="role">{b.role}</span>
                  </p>
                  <h3>{b.name}</h3>
                  <p className="brand-line">{b.line}</p>
                  <p className="brand-about">{b.about}</p>
                  <ul className="facts">
                    {b.facts.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <a className="btn btn-ghost visit" href={b.url} target="_blank" rel="noopener">
                    {b.visit}
                    <svg viewBox="0 0 12 12" aria-hidden>
                      <path d="M3 9l6-6M4 3h5v5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* How the brands feed each other */}
        <section className="section wrap fly-section" aria-labelledby="fly-title">
          <div className="section-head">
            <h2 id="fly-title">{t.flywheel.title}</h2>
            <p>{t.flywheel.lead}</p>
          </div>
          <div className="fly">
            <div className="orbit" aria-hidden>
              <svg viewBox="0 0 400 400" className="orbit-ring">
                <circle cx="200" cy="200" r="150" fill="none" stroke="rgba(255,255,255,.16)" strokeDasharray="2 7" strokeWidth="2" />
                <circle cx="200" cy="200" r="96" fill="none" stroke="rgba(255,255,255,.07)" strokeWidth="1" />
              </svg>
              <LogoMark className="orbit-core" />
              {brands.map((b, i) => (
                <Image key={b.id} className={`orbit-node on-${i + 1}`} src={b.icon} alt="" width={200} height={200} />
              ))}
            </div>
            <ol className="fly-list">
              {t.flywheel.links.map((l) => {
                const from = brands.find((b) => b.name === l.from)!;
                const to = brands.find((b) => b.name === l.to)!;
                return (
                  <li key={l.from}>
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
          </div>
        </section>

        {/* Process */}
        <section id="how" className="section wrap" aria-labelledby="how-title">
          <div className="section-head">
            <h2 id="how-title">{t.how.title}</h2>
          </div>
          <ol className="how">
            {t.how.steps.map((s, i) => (
              <li key={s.title}>
                <span className="how-n" aria-hidden>
                  {i + 1}
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Vision */}
        <section id="vision" className="section wrap vision" aria-labelledby="vision-title">
          <h2 id="vision-title" className="vision-title">{t.vision.title}</h2>
          <p className="vision-statement">{t.vision.statement}</p>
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
          <div className="office">
            <div className="office-city">
              <Stars count={60} seed={3} />
              <h2 id="company-title">{t.office.title}</h2>
              <p className="city">{t.office.city}</p>
              <address>{t.company.rows[2].value}</address>
              <a className="btn btn-ghost" href={MAP_URL} target="_blank" rel="noopener">
                {t.office.mapLabel}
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
        <section className="contact" aria-labelledby="contact-title">
          <Stars count={90} seed={21} />
          <div className="horizon" aria-hidden />
          <div className="wrap contact-in">
            <h2 id="contact-title">{t.contact.title}</h2>
            <p>{t.contact.lead}</p>
            <a className="btn btn-light btn-lg" href={mail}>
              {t.contact.cta}
            </a>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot-in">
          <span className="brand">
            <LogoMark className="brand-mark" />
            <span className="brand-word">
              yoomp<span className="brand-group">group</span>
            </span>
          </span>
          <p>
            © 2026 YOOMP LTD. {t.footer.rights} {t.company.rows[1].label} {t.company.rows[1].value}. {t.company.rows[2].value}.
          </p>
        </div>
      </footer>
    </>
  );
}
