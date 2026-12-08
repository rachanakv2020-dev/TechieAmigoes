import { useEffect, useRef, useState } from 'react';
import ContactForm from './components/ContactForm';
import ThemeToggle from './components/ThemeToggle';
import Icon from './components/Icon';
import Illustration from './components/Illustration';
import ScrollRibbon from './components/ScrollRibbon';
import MotionMotif from './components/MotionMotif';
import ServicesBackground from './components/ServicesBackground';
import useScrollMotion from './hooks/useScrollMotion';
import Purpose from './components/Purpose';
import NebulaHero from './components/NebulaHero';
import { services, projects, articles, questions, steps, platforms, routeMeta } from './content';

const MAILTO_ENQUIRY =
  'mailto:hello@techieamigoes.com?subject=' +
  encodeURIComponent('Project enquiry') +
  '&body=' +
  encodeURIComponent(
    'Hi Techie Amigoes,\n\nI would like to discuss a project:\n- Project type:\n- Goal:\n- Rough timeline:\n'
  );

function Brand({ idPrefix = 'brand' }) {
  const gradId = `${idPrefix}-grad`;
  const swooshId = `${idPrefix}-swoosh`;
  return (
    <a href="/" className="brand" aria-label="Techie Amigoes home">
      <svg
        width="186"
        height="38"
        viewBox="0 0 220 44"
        fill="none"
        role="img"
        aria-hidden="true"
        className="brand-svg"
      >
        <defs>
          <linearGradient id={gradId} x1="2" y1="6" x2="46" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="52%" stopColor="#155CF6" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
          <linearGradient id={swooshId} x1="4" y1="40" x2="48" y2="4" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#155CF6" />
            <stop offset="55%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        <g>
          <path
            d="M4.5 12.5C5.2 9.8 7.2 8.5 10 8.5H24.5L22 14.2H16.2L11.8 32.5H5.8L10.2 14.2H4L4.5 12.5Z"
            fill={`url(#${gradId})`}
          />
          <path
            d="M26.5 8.5H31.5L40.5 32.5H34.2L32.4 27.3H23L20.2 32.5H14.2L26.5 8.5ZM25.2 22.4H30.7L28.6 16L25.2 22.4Z"
            fill={`url(#${gradId})`}
          />
          <path
            d="M5 31.8C2.2 36.4 7.1 41.4 17.1 36.4C27.6 31 38.2 20.6 41.4 11.9C42.9 7.8 40.9 5 36.9 5.8C41.4 6.4 41.7 9.8 38.8 14.3C34.1 21.7 24.5 30 15.3 34.4C8.1 37.9 4.6 35.6 6.2 31.8H5Z"
            fill={`url(#${swooshId})`}
          />
        </g>
        <line x1="50" y1="9" x2="50" y2="35" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.25" />
        <text
          x="61"
          y="28"
          fill="currentColor"
          fontFamily="'Space Grotesk', 'Geist', system-ui, sans-serif"
          fontSize="20"
          fontWeight="700"
          letterSpacing="-0.03em"
        >
          TechieAmigoes
        </text>
      </svg>
    </a>
  );
}

function Header({ currentPath }) {
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);
  const toggleBtnRef = useRef(null);

  useEffect(() => {
    setOpen(false);
  }, [currentPath]);

  useEffect(() => {
    if (!open) return undefined;

    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        requestAnimationFrame(() => toggleBtnRef.current?.focus());
      }
    };
    const onPointerDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  const navItems = [
    ['/', 'Home'],
    ['/services', 'Services'],
    ['/work', 'Work'],
    ['/about', 'About'],
  ];

  return (
    <>
      {open && <div className="nav-backdrop" aria-hidden="true" onClick={closeMenu} />}
      <header className="site-header" ref={headerRef}>
        <div className="container header-inner">
          <Brand idPrefix="header-brand" />
          <nav
            aria-label="Main navigation"
            id="navigation"
            className={'navigation' + (open ? ' open' : '')}
          >
            {navItems.map(([href, label]) => {
              const isCurrent =
                href === '/'
                  ? currentPath === '/'
                  : currentPath === href || currentPath.startsWith(href + '/');
              return (
                <a
                  key={href}
                  href={href}
                  aria-current={isCurrent ? 'page' : undefined}
                  onClick={closeMenu}
                >
                  {label}
                </a>
              );
            })}
            <a className="button primary mobile-nav-cta" href="/contact" onClick={closeMenu}>
              Start a project <Icon name="arrow-up-right" size={16} />
            </a>
          </nav>

          <div className="header-actions">
            <a className="button primary small header-cta" href="/contact">
              Start a project <Icon name="arrow-up-right" size={16} />
            </a>
            <ThemeToggle />
            <button
              ref={toggleBtnRef}
              className="menu-toggle"
              type="button"
              aria-expanded={open}
              aria-controls="navigation"
              onClick={() => setOpen((prev) => !prev)}
            >
              <span>{open ? 'Close' : 'Menu'}</span>
              <Icon name={open ? 'close' : 'menu'} size={18} />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

function Mockup({ variant = 0, compact = false }) {
  const scene = variant % 3;
  const p = projects[variant % projects.length];
  return (
    <div
      className={'mockup scene-' + scene + (compact ? ' compact' : '')}
      role="img"
      aria-label={p.name + ' design concept: desktop and mobile interface preview'}
    >
      <div className="mock-window">
        <div className="window-bar">
          <i />
          <i />
          <i />
          <span>{p.name.toLowerCase()} · concept preview</span>
        </div>
        <div className="mock-nav">
          <b>
            {p.name.toUpperCase()}
            <em>®</em>
          </b>
          <span>
            Discover &nbsp; About &nbsp; Contact <Icon name="arrow-up-right" size={14} />
          </span>
        </div>
        {scene === 2 ? (
          <div className="dashboard">
            <aside>
              Overview
              <br />
              <br />
              Projects
              <br />
              <br />
              Analytics
              <br />
              <br />
              Settings
            </aside>
            <div>
              <small>YOUR WORK, IN FOCUS</small>
              <h4>
                A little clarity.
                <br />A lot of possibility.
              </h4>
              <div className="chart">
                {[30, 55, 43, 72, 59, 85, 96].map((h, i) => (
                  <i key={i} style={{ height: h + '%' }} />
                ))}
              </div>
              <div className="mock-metrics">
                <span>Plan your day</span>
                <span>
                  Keep moving <Icon name="arrow-up-right" size={14} />
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="mock-body">
            <div>
              <small>{scene === 0 ? 'SPACES FOR A SLOWER LIFE' : 'THOUGHTFULLY MADE. EVERY DAY.'}</small>
              <h4>
                {scene === 0 ? (
                  <>
                    Room to
                    <br />
                    feel at home.
                  </>
                ) : (
                  <>
                    Less, but
                    <br />
                    better.
                  </>
                )}
              </h4>
              <p>
                {scene === 0
                  ? 'Considered spaces. Meaningful living.'
                  : 'Objects with purpose. Designed to stay.'}
              </p>
              <span className="mock-button">
                {scene === 0 ? 'Explore our spaces' : 'Shop the collection'}{' '}
                <Icon name="arrow-up-right" size={14} />
              </span>
            </div>
            <div className="mock-art">
              <div className="arch" />
              <div className="vase" />
              <div className="pedestal" />
            </div>
          </div>
        )}
      </div>
      <div className="mock-phone">
        <div className="phone-notch" />
        <small>{p.name.toUpperCase()}</small>
        <div className="phone-art" />
        <b>{variant === 2 ? 'Make space for great work.' : 'Made for your everyday.'}</b>
        <span>
          Explore <Icon name="arrow-up-right" size={14} />
        </span>
      </div>
    </div>
  );
}

function HeroShowcase() {
  return (
    <div className="hero-showcase">
      <Mockup variant={0} />
      <div className="hero-showcase-caption">
        <span>Concept preview · Forma Architectural Studio</span>
        <a href="/work/forma" className="text-link">
          View concept <Icon name="arrow-up-right" size={15} />
        </a>
      </div>
    </div>
  );
}

function TechVisual({ kind = 0 }) {
  return (
    <div className={'tech-visual visual-' + kind} aria-hidden="true">
      <div className="visual-orbit" />
      <div className="visual-sheet">
        <div className="mini-top">
          <i />
          <i />
          <i />
        </div>
        {kind === 1 ? (
          <div className="product-tiles">
            <i />
            <i />
            <i />
          </div>
        ) : kind === 2 ? (
          <div className="code-lines">
            {'<build>'}
            <br />
            &nbsp; ideas.into(reality)
            <br />
            {'</build>'}
          </div>
        ) : kind === 3 ? (
          <div className="wireframes">
            <i />
            <i />
            <i />
          </div>
        ) : kind === 4 ? (
          <div className="shield">
            <Icon name="check" size={14} />
          </div>
        ) : kind === 5 ? (
          <div className="bars">
            {[35, 55, 46, 75, 90].map((h, i) => (
              <i key={i} style={{ height: h + '%' }} />
            ))}
          </div>
        ) : (
          <>
            <div className="mini-title" />
            <div className="mini-copy" />
            <div className="mini-block" />
          </>
        )}
      </div>
      <span className="floating-icon">
        <Icon type={kind} />
      </span>
      <span className="accent-cube" />
    </div>
  );
}

function Heading({ label, title, copy, children }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{label}</p>
        <h2>{title}</h2>
        {copy && <p className="section-copy">{copy}</p>}
      </div>
      {children}
    </div>
  );
}

function ServicesList() {
  const [expandedSlug, setExpandedSlug] = useState(null);

  useEffect(() => {
    const syncHash = () => {
      const hash = location.hash.replace(/^#/, '');
      if (hash && services.some((s) => s.slug === hash)) {
        setExpandedSlug(hash);
      }
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const toggle = (slug) => {
    setExpandedSlug((prev) => (prev === slug ? null : slug));
  };

  return (
    <div className="services-list">
      {services.map((s, i) => {
        const isOpen = expandedSlug === s.slug;
        const panelId = `service-panel-${s.slug}`;
        return (
          <article className={'service-line' + (isOpen ? ' is-open' : '')} id={s.slug} key={s.slug}>
            <button
              type="button"
              className="service-line-trigger"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggle(s.slug)}
            >
              <span className="service-line-top">
                <span className="service-line-number">0{i + 1}</span>
                <span className="service-line-icon" aria-hidden="true">
                  <Icon type={i} size={24} />
                </span>
                <span className="service-line-action" aria-hidden="true">
                  <Icon name={isOpen ? 'close' : 'plus'} size={20} />
                </span>
              </span>

              <span className="service-line-heading">
                <span className="service-category">{s.category}</span>
                <h3>{s.title}</h3>
                <span className="service-audience">{s.audience}</span>
              </span>

              <span className="service-line-body">
                <span className="service-description">{s.description}</span>
                <span className="service-scope-cue">
                  {isOpen ? 'Hide scope & deliverables' : 'Explore scope & deliverables'}
                  <Icon name={isOpen ? 'arrow-up' : 'arrow-up-right'} size={15} />
                </span>
              </span>
            </button>

            <div className="service-line-panel" id={panelId} hidden={!isOpen}>
              <div className="service-panel-grid">
                <div>
                  <p className="service-panel-label">What&apos;s included</p>
                  <ul className="service-deliverables">
                    {s.items.map((item) => (
                      <li key={item}>
                        <Icon name="check" size={15} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="service-panel-meta">
                  <div className="service-meta-block">
                    <span>Typical timeline</span>
                    <strong>{s.timeline}</strong>
                  </div>
                  <div className="service-meta-block">
                    <span>Starting investment</span>
                    <strong>{s.startingFrom}</strong>
                  </div>
                  <div className="service-panel-actions">
                    <a className="button primary small" href={`/contact?service=${s.slug}`}>
                      Start this project <Icon name="arrow-up-right" size={16} />
                    </a>
                    <a className="text-link" href={`/services/${s.slug}`}>
                      Full service page <Icon name="arrow-up-right" size={15} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

function ProjectGrid({ filter = 'All', limit }) {
  const list = projects
    .filter((p) => filter === 'All' || p.category === filter)
    .slice(0, limit || projects.length);

  return (
    <div className="projects-grid">
      {list.map((p) => (
        <article className="project-card" key={p.slug}>
          <a className="project-image" href={'/work/' + p.slug} aria-label={`Inspect ${p.name} concept`}>
            <Mockup variant={projects.indexOf(p)} compact />
          </a>
          <div className="project-meta">
            <span>{p.category}</span>
            <span className="concept-label">Design concept</span>
          </div>
          <h3>
            <a href={'/work/' + p.slug}>
              {p.name}
              <Icon name="arrow-up-right" size={18} />
            </a>
          </h3>
          <p>{p.description}</p>
          <p className="project-focus">
            <strong>UX focus:</strong> {p.focus}
          </p>
        </article>
      ))}
    </div>
  );
}

function Process({ compact = false }) {
  return (
    <section className="container section" id="approach">
      <Heading
        label="OUR APPROACH"
        title="Good work takes shape, step by step."
        copy="A considered process makes room for better questions, thoughtful design, and dependable delivery."
      >
        {compact && (
          <a className="text-link" href="/services#approach">
            See full services <Icon name="arrow-up-right" size={16} />
          </a>
        )}
      </Heading>
      <div className="process-grid">
        <span className="process-track" aria-hidden="true" />
        {steps.map(([t, c, output], i) => (
          <article className="process-step" key={t}>
            <span className="step-number">0{i + 1}</span>
            <Icon name={['search', 'design', 'code', 'rocket'][i]} size={24} />
            <h3>{t}</h3>
            <p>{c}</p>
            <span className="step-output">Output: {output}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="cta-section" aria-label="Start a project">
      <div className="container cta-inner">
        <div className="cta-copy">
          <p className="eyebrow">READY WHEN YOU ARE</p>
          <h2>
            Have a project in mind?
            <br />
            Let&apos;s plan your next step.
          </h2>
          <p>
            Tell us what you are building—whether it&apos;s a new website, an online store, or a
            custom web app. We&apos;ll respond within 1 business day with honest recommendations and
            next steps.
          </p>
          <div className="actions">
            <a className="button primary" href="/contact">
              Start your project <Icon name="arrow-up-right" size={16} />
            </a>
            <a className="inverse-link" href={MAILTO_ENQUIRY}>
              or email hello@techieamigoes.com <Icon name="arrow-up-right" size={16} />
            </a>
          </div>
          <p className="cta-reassurance">
            Takes ~2 minutes · No obligation · Written scope before any commitment
          </p>
        </div>

        <div className="cta-art">
          <MotionMotif kind="launch" />
        </div>

        <div className="cta-contact-grid">
          <div>
            <span className="cta-meta-label">What we do</span>
            <strong>Web, commerce &amp; product</strong>
          </div>
          <div>
            <span className="cta-meta-label">First step</span>
            <strong>Clear scope together</strong>
          </div>
          <div>
            <span className="cta-meta-label">Response</span>
            <strong>Within 1 business day</strong>
          </div>
          <div>
            <span className="cta-meta-label">Say hello</span>
            <a href={MAILTO_ENQUIRY}>hello@techieamigoes.com</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <Brand idPrefix="footer-brand" />
          <p>
            Websites, e-commerce stores, and custom web applications designed and built around real
            business goals.
          </p>
          <a className="footer-link footer-email-link" href={MAILTO_ENQUIRY}>
            hello@techieamigoes.com <Icon name="arrow-up-right" size={16} />
          </a>
        </div>

        <div>
          <h3>Services</h3>
          <ul className="footer-list">
            {services.map((s) => (
              <li key={s.slug}>
                <a className="footer-link" href={'/services#' + s.slug}>
                  {s.short}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Company</h3>
          <ul className="footer-list">
            {[
              ['About', '/about'],
              ['Work', '/work'],
              ['Process', '/services#approach'],
              ['Contact', '/contact'],
            ].map(([label, href]) => (
              <li key={label}>
                <a className="footer-link" href={href}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Start a conversation</h3>
          <p>
            Share your goals, timeline, or rough idea—we&apos;ll help you shape a practical starting
            scope.
          </p>
          <a className="footer-link footer-cta-link" href="/contact">
            Prepare a project brief <Icon name="arrow-up-right" size={16} />
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Techie Amigoes</span>
        <div className="footer-legal-links">
          <a className="footer-link" href="/privacy">
            Privacy
          </a>
          <a className="footer-link" href="/terms">
            Terms
          </a>
          <a className="footer-link" href="#top">
            Back to top <Icon name="arrow-up" size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}

function WhySection() {
  return (
    <section className="container section">
      <Heading
        label="WHY TECHIE AMIGOES"
        title="Technology should make your business easier to choose."
        copy="We combine conversion-aware UX, crisp UI craft, and dependable engineering—without agency fluff or surprise scope."
      />
      <div className="why-grid">
        <div className="why-main">
          <p className="eyebrow">CLARITY OVER COMPLEXITY</p>
          <h3>Built around your goals, not templates.</h3>
          <p className="why-main-copy">
            Every layout decision, line of copy, and technical choice has one job: helping your
            visitors understand your offer and take the next step.
          </p>
          <TechVisual kind={2} />
        </div>
        {[
          [
            'Direct access to builders',
            'Collaborate directly with the designers and developers shaping your product—no layers of account managers.',
          ],
          [
            'Conversion-aware UX',
            'Clear messaging hierarchy, scannable sections, and friction-free enquiry or checkout flows built in from day one.',
          ],
          [
            'Speed, accessibility & SEO',
            'Clean semantic markup, WCAG 2.2 AA contrast, responsive layouts, and Core Web Vitals awareness as standard.',
          ],
          [
            'Transparent scope & care',
            'Written milestones before build starts, clean handover documentation, and optional ongoing maintenance.',
          ],
        ].map(([t, c], i) => (
          <article key={t}>
            <Icon name={['people', 'design', 'zap', 'shield'][i]} size={24} />
            <h3>{t}</h3>
            <p>{c}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function TechStackSection() {
  return (
    <section className="container section stack-section" id="technology">
      <Heading
        label="MODERN FOUNDATION"
        title="Platforms we build on."
        copy="We pick proven, maintainable tools tailored to your team—whether that means a custom React web app, a Shopify store, or a headless CMS."
      />
      <div className="platforms-grid">
        {platforms.map(([name, role]) => (
          <article className="platform-card" key={name}>
            <h3>{name}</h3>
            <p>{role}</p>
          </article>
        ))}
      </div>
      <div className="stack-standards">
        {[
          'Core Web Vitals focus',
          'WCAG 2.2 AA accessible',
          'SEO-ready architecture',
          'Clean handover docs',
        ].map((item) => (
          <span key={item}>
            <Icon name="check" size={16} /> {item}
          </span>
        ))}
      </div>
    </section>
  );
}

function FAQSection({ limit, showMoreLink = false }) {
  const items = limit ? questions.slice(0, limit) : questions;
  return (
    <section className="soft-section" id="faq">
      <div className="container section faq-layout">
        <div>
          <p className="eyebrow">CLEAR ANSWERS</p>
          <h2>
            Questions?
            <br />
            We&apos;ve got answers.
          </h2>
          <p>
            Planning a website or custom build often starts with a few practical questions about
            budget, timing, and what you need ready.
          </p>
          {showMoreLink ? (
            <a className="text-link" href="/services#faq">
              See all questions <Icon name="arrow-up-right" size={16} />
            </a>
          ) : (
            <a className="text-link" href="/contact">
              Ask about your project <Icon name="arrow-up-right" size={16} />
            </a>
          )}
        </div>
        <div className="faq-list">
          {items.map(([q, a]) => (
            <details key={q}>
              <summary>
                <span>{q}</span>
                <span className="faq-icon" aria-hidden="true">
                  <Icon name="plus" size={20} />
                </span>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Home() {
  return (
    <>
      <NebulaHero visual={<HeroShowcase />} />

      <div className="trust-strip" aria-label="Studio commitments">
        <div className="container trust-grid">
          {[
            ['people', 'Direct builder collaboration'],
            ['target', 'Written scope upfront'],
            ['zap', 'Reply within 1 business day'],
            ['shield', 'Full code & asset handover'],
          ].map(([icon, label]) => (
            <div className="trust-item" key={label}>
              <Icon name={icon} size={20} />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>

      <section className="container section">
        <Heading
          label="WHAT WE DO"
          title="Websites, stores, and web apps shaped around real goals."
          copy="Six focused capabilities—from first impression to launch and ongoing care."
        >
          <a className="text-link" href="/services">
            Explore all services <Icon name="arrow-up-right" size={16} />
          </a>
        </Heading>
        <div className="services-overview-grid">
          {services.map((s, i) => (
            <article className="overview-card" key={s.slug}>
              <div className="overview-card-head">
                <span className="overview-icon" aria-hidden="true">
                  <Icon type={i} size={22} />
                </span>
                <span className="overview-category">{s.category}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.audience}.</p>
              <a className="text-link" href={`/services#${s.slug}`}>
                Explore scope <Icon name="arrow-up-right" size={15} />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="soft-section">
        <div className="container section">
          <Heading
            label="SELECTED WORK"
            title="Concept explorations across web, commerce, and product."
            copy="Design demonstrations showing how we approach structure, visual hierarchy, and low-friction user journeys."
          >
            <a className="text-link" href="/work">
              Explore all concepts <Icon name="arrow-up-right" size={16} />
            </a>
          </Heading>
          <ProjectGrid limit={3} />
        </div>
      </section>

      <Process compact />

      <section className="soft-section">
        <WhySection />
      </section>

      <section className="container section about-split">
        <div>
          <p className="eyebrow">ABOUT THE AMIGOES</p>
          <h2>A focused team of designers and engineers working directly with you.</h2>
          <p>
            Techie Amigoes pairs product-minded UX design with pragmatic engineering. You work
            directly with the people building your site or application—reviewing real staging
            builds early, agreeing scope in writing, and owning everything we ship.
          </p>
          <div className="actions">
            <a className="button primary" href="/contact">
              Start a project <Icon name="arrow-up-right" size={16} />
            </a>
            <a className="text-link" href="/about">
              More about how we work <Icon name="arrow-up-right" size={16} />
            </a>
          </div>
        </div>
        <Illustration kind="collaboration" className="about-illustration" />
      </section>

      <FAQSection limit={3} showMoreLink />
      <CTA />
    </>
  );
}

function StudioCards() {
  const offers = [
    {
      eyebrow: 'WEB DESIGN & DEVELOPMENT',
      title: 'Websites with a point of view.',
      copy: 'Clear, expressive websites that make it easier for the right people to understand what you do.',
      slug: 'website-development',
      visual: 0,
    },
    {
      eyebrow: 'PRODUCT DESIGN & ENGINEERING',
      title: 'Digital products built around people.',
      copy: 'Thoughtful storefronts and web applications that bring useful ideas to life.',
      slug: 'web-applications',
      visual: 1,
    },
  ];
  return (
    <section className="container section studio-offers">
      <Heading label="WHAT WE MAKE" title={<>Form follows <em className="serif-accent">feeling.</em></>} />
      <div className="studio-offer-grid">
        {offers.map((offer) => (
          <article className="studio-offer-card" key={offer.slug}>
            <TechVisual kind={offer.visual} />
            <div className="studio-offer-body">
              <p className="eyebrow">{offer.eyebrow}</p>
              <h3>{offer.title}</h3>
              <p>{offer.copy}</p>
              <a className="text-link" href={`/contact?service=${offer.slug}`}>
                Start this service <Icon name="arrow-up-right" size={16} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ReassuranceStrip() {
  const items = [
    ['1 business day', 'Typical enquiry response'],
    ['2–6 weeks', 'Planned first milestone'],
    ['Fixed written quote', 'Agreed scope before build'],
    ['Full ownership', 'Code, domain & docs handed over'],
  ];
  return (
    <section className="studio-stats" aria-label="Working standards">
      <div className="container studio-stats-grid">
        {items.map(([value, label]) => (
          <div key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function PageIntro({ label, title, copy, crumbLabel }) {
  return (
    <section className="container page-intro">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <a href="/">Home</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{crumbLabel || title}</span>
      </nav>
      <p className="eyebrow">{label}</p>
      <h1>{title}</h1>
      {copy && <p className="page-intro-copy">{copy}</p>}
    </section>
  );
}

function ServicesPage() {
  return (
    <>
      <section className="services-tunnel-hero" aria-label="Techie Amigoes services introduction">
        <ServicesBackground />
        <PageIntro
          crumbLabel="Services"
          label="OUR SERVICES"
          title="The right technology for your next move."
          copy="Explore our capabilities. Scope and technology are selected around your project requirements."
        />
      </section>

      <div className="trust-strip">
        <div className="container trust-grid">
          {[
            ['people', 'Direct builder collaboration'],
            ['target', 'Scope agreed upfront'],
            ['mobile', 'Mobile-first & accessible'],
            ['shield', 'Post-launch care & handover'],
          ].map(([icon, t]) => (
            <div className="trust-item" key={t}>
              <Icon name={icon} size={20} />
              <span>{t}</span>
            </div>
          ))}
        </div>
      </div>

      <section className="container section page-content" aria-labelledby="services-list-heading">
        <h2 id="services-list-heading" className="sr-only">
          Service capabilities
        </h2>
        <ServicesList />
      </section>

      <Process />
      <ReassuranceStrip />
      <ScrollRibbon />
      <StudioCards />
      <TechStackSection />
      <FAQSection />
      <CTA />
    </>
  );
}

function Work() {
  const [filter, setFilter] = useState('All');
  return (
    <>
      <PageIntro
        crumbLabel="Work"
        label="OUR WORK / CONCEPT EXPLORATIONS"
        title="Ideas made tangible."
        copy="Four design concepts exploring different business needs. These are design demonstrations, not completed client commissions."
      />
      <section className="container section page-content">
        <div className="filters" role="group" aria-label="Filter projects">
          {['All', ...projects.map((p) => p.category)].map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={t === filter}
              onClick={() => setFilter(t)}
            >
              {t}
            </button>
          ))}
        </div>
        <ProjectGrid filter={filter} />
      </section>
      <CTA />
    </>
  );
}

function Contact({ initialServiceSlug }) {
  return (
    <>
      <PageIntro
        crumbLabel="Contact"
        label="LET'S BUILD WHAT'S NEXT"
        title="Big possibilities. One clear conversation."
        copy="Share a few lines about your project, goals, and timeline—we respond within 1 business day."
      />
      <section className="container contact-layout section page-content">
        <div>
          <h2>Your next chapter starts here.</h2>
          <p>
            Have a full brief ready, or still narrowing down your options? Either way, we&apos;d
            love to help you map out a practical first step.
          </p>
          <a className="contact-email" href={MAILTO_ENQUIRY}>
            hello@techieamigoes.com <Icon name="arrow-up-right" size={16} />
          </a>
          <div className="contact-note">
            <Icon type={4} />
            <h3>What happens next?</h3>
            <p>
              Send your enquiry via the form or email. We&apos;ll review your goals, suggest a quick
              discovery call if helpful, and agree on a clear written scope before any work begins.
            </p>
          </div>
        </div>
        <ContactForm services={services} initialServiceSlug={initialServiceSlug} />
      </section>
    </>
  );
}

function About() {
  return (
    <>
      <PageIntro
        crumbLabel="About"
        label="ABOUT TECHIE AMIGOES"
        title="Your ideas. Our technology. A shared ambition."
        copy="We turn your ideas into fast, thoughtful digital experiences that help your business grow."
      />
      <section className="container about-split section page-content">
        <div>
          <h2>Technology with people at the centre.</h2>
          <p>
            Techie Amigoes is a technology partner for individuals, founders and businesses building
            their digital presence. We bring thoughtful design and practical development together,
            from an initial website to a more ambitious digital product.
          </p>
          <h3>One team, working with you.</h3>
          <p>
            Our approach connects strategy, interface design and development. We begin with your
            audience, priorities and the experience you want to create.
          </p>
          <h3>Clear thinking. Shared progress.</h3>
          <p>
            We believe in accessible experiences, understandable decisions and a scope everyone can
            work from. We keep the conversation open as your project takes shape.
          </p>
          <a className="button primary" href="/contact">
            Start a project <Icon name="arrow-up-right" size={16} />
          </a>
        </div>
        <Illustration kind="collaboration" className="about-illustration" />
      </section>
      <WhySection />
      <Purpose />
      <div className="soft-section">
        <Process />
      </div>
      <CTA />
    </>
  );
}

function Detail({ kind, slug }) {
  const list = kind === 'services' ? services : kind === 'work' ? projects : articles;
  const item = list.find((x) => x.slug === slug);
  if (!item) return <NotFound />;
  const kindLabel = kind === 'work' ? 'Work' : kind === 'services' ? 'Services' : 'Insights';

  return (
    <>
      <PageIntro
        crumbLabel={`${kindLabel} / ${item.title || item.name}`}
        label={
          kind === 'work'
            ? item.category + ' / DESIGN CONCEPT'
            : kind === 'insights'
              ? item.category + ' / ' + item.time + ' MIN READ'
              : 'OUR SERVICES'
        }
        title={item.title || item.name}
        copy={item.description || item.excerpt}
      />
      <section className="container section page-content detail-layout">
        <div className="detail-main">
          {kind === 'services' ? (
            <>
              <TechVisual kind={services.indexOf(item)} />
              <h2>Made around your business.</h2>
              <p>
                {item.description} We start by understanding your audience, goals and current setup,
                then agree a practical scope and technical approach with you.
              </p>
              <h3>What we deliver</h3>
              <ul>
                {item.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <h3>Typical timing and investment</h3>
              <p>
                Typical timeline: <strong>{item.timeline}</strong> · Starting investment:{' '}
                <strong>{item.startingFrom}</strong>. Final timing and investment depend on scope,
                content readiness, and integrations, always agreed in writing upfront.
              </p>
            </>
          ) : kind === 'work' ? (
            <>
              <Mockup variant={projects.indexOf(item)} />
              <p className="disclosure">
                Fictional concept project. No client engagement, launch or measured business results
                are claimed.
              </p>
              <h2>{item.name}: the design brief</h2>
              <p>{item.brief}</p>
              <h3>The approach</h3>
              <p>{item.approach}</p>
              <h3>Designed to explore</h3>
              <ul>
                {item.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <p className="article-lead">{item.excerpt}</p>
              {item.sections.map(([t, c]) => (
                <section key={t}>
                  <h2>{t}</h2>
                  <p>{c}</p>
                </section>
              ))}
            </>
          )}
        </div>

        <aside className="detail-aside">
          <p className="eyebrow">YOUR NEXT CHAPTER</p>
          <h3>Let&apos;s put your ideas to work.</h3>
          <p>Share your goals and we&apos;ll help shape a practical starting point.</p>
          <a
            className="button primary"
            href={kind === 'services' ? `/contact?service=${item.slug}` : '/contact'}
          >
            Start a project <Icon name="arrow-up-right" size={16} />
          </a>
          <a className="text-link" href={'/' + kind}>
            <Icon name="arrow-left" size={16} /> Back to {kind === 'work' ? 'our work' : kind}
          </a>
        </aside>
      </section>
      <CTA />
    </>
  );
}

function Legal({ terms }) {
  const content = terms
    ? [
        [
          'Using this website',
          'This website introduces Techie Amigoes and its services. You may browse the content and contact us to discuss a project. Do not misuse the website, interfere with its operation or submit unlawful material.',
        ],
        [
          'Project agreements',
          'Website content is general information, not a binding quotation. Project scope, deliverables, fees, schedule, intellectual property, revisions and support must be agreed separately in writing before work starts.',
        ],
        [
          'Concept work and content',
          'Portfolio concepts are fictional design demonstrations and do not represent commissioned client work or measured outcomes. Site text, visual concepts and branding may not be republished as your own.',
        ],
        [
          'Questions',
          'Contact hello@techieamigoes.com for questions or a project-specific agreement.',
        ],
      ]
    : [
        [
          'Information you choose to share',
          'The contact form collects your name, email address, optional company, project type, optional budget/timeline, and project summary solely to respond to your enquiry. Avoid sending passwords or sensitive personal information.',
        ],
        [
          'How enquiry information is used',
          'Information you send is used to review your goals, reply within 1 business day, and discuss potential work. We never sell or share your enquiry details with third-party marketers.',
        ],
        [
          'Cookies and local storage',
          'We do not use advertising or tracking cookies. Your light or dark theme preference is stored locally in your browser under techieamigoes_theme.',
        ],
        [
          'Retention and your choices',
          'Email hello@techieamigoes.com at any time to request access, correction, or deletion of enquiry details you have shared.',
        ],
      ];

  return (
    <>
      <PageIntro
        crumbLabel={terms ? 'Terms' : 'Privacy'}
        label="WEBSITE INFORMATION"
        title={terms ? 'Terms and conditions' : 'Privacy policy'}
        copy="Last updated: December 2026"
      />
      <article className="container section legal page-content">
        {content.map(([t, c]) => (
          <section key={t}>
            <h2>{t}</h2>
            <p>{c}</p>
          </section>
        ))}
      </article>
    </>
  );
}

function NotFound() {
  return (
    <>
      <PageIntro
        crumbLabel="Not found"
        label="404 / PAGE NOT FOUND"
        title="Let's get you back on track."
        copy="This page doesn't exist. Explore our services or tell us what you have in mind."
      />
      <section className="container section not-found-panel">
        <div className="not-found-code" aria-hidden="true">
          404
        </div>
        <div className="not-found-actions">
          <a className="button primary" href="/">
            Back to home <Icon name="arrow-up-right" size={16} />
          </a>
          <a className="button secondary" href="/services">
            Explore services <Icon name="arrow-up-right" size={16} />
          </a>
          <a className="text-link" href="/contact">
            Start a project <Icon name="arrow-up-right" size={16} />
          </a>
        </div>
      </section>
    </>
  );
}

export default function App() {
  useScrollMotion();
  const path = location.pathname.replace(/\/$/, '') || '/';
  const parts = path.split('/').filter(Boolean);
  const searchParams =
    typeof location.search === 'string' ? new URLSearchParams(location.search) : null;
  const serviceParam = searchParams?.get('service') || '';

  const page =
    path === '/' ? (
      <Home />
    ) : path === '/services' ? (
      <ServicesPage />
    ) : path === '/work' ? (
      <Work />
    ) : path === '/about' ? (
      <About />
    ) : path === '/contact' ? (
      <Contact initialServiceSlug={serviceParam} />
    ) : path === '/privacy' ? (
      <Legal terms={false} />
    ) : path === '/terms' ? (
      <Legal terms={true} />
    ) : parts.length === 2 && ['services', 'work', 'insights'].includes(parts[0]) ? (
      <Detail kind={parts[0]} slug={parts[1]} />
    ) : (
      <NotFound />
    );

  useEffect(() => {
    const list = parts[0] === 'services' ? services : parts[0] === 'work' ? projects : articles;
    const detail = parts.length === 2 ? list.find((item) => item.slug === parts[1]) : null;
    const [routeTitle, routeDescription] = routeMeta[path] || [
      'Page not found',
      'Explore Techie Amigoes services, design concepts, and project enquiries.',
    ];
    document.title = (detail?.title || detail?.name || routeTitle) + ' | Techie Amigoes';
    const description = detail?.description || detail?.excerpt || routeDescription;
    for (const selector of [
      'meta[name="description"]',
      'meta[property="og:description"]',
      'meta[name="twitter:description"]',
    ]) {
      const el = document.querySelector(selector);
      if (el) el.content = description;
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = document.title;
    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.content = document.title;
    const origin = document.querySelector('link[rel="canonical"]')?.href || location.origin;
    const canonical = new URL(path, origin).href;
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonical);
  }, [path]);

  return (
    <div id="top" className="app-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header currentPath={path} />
      <div className="reading-progress" aria-hidden="true" />
      <main id="main">{page}</main>
      <Footer />
    </div>
  );
}
