import { useEffect, useRef, useState } from 'react';
import ContactForm from './components/ContactForm';
import ThemeToggle from './components/ThemeToggle';
import Icon from './components/Icon';
import Illustration from './components/Illustration';
import ScrollRibbon from './components/ScrollRibbon';
import MotionMotif from './components/MotionMotif';
import useScrollMotion from './hooks/useScrollMotion';
import Purpose from './components/Purpose';
import NebulaHero from './components/NebulaHero';
import CrownSplashBackground from './components/CrownSplashBackground';
import { services, projects, articles, questions, steps, routeMeta } from './content';

function Brand() {
  return (
    <a href="/" className="brand" aria-label="Techie Amigoes home">
      <img className="logo-light" src="/techieamigoes-logo-light.png" width="200" height="45" alt="Techie Amigoes" />
      <img className="logo-dark" src="/techieamigoes-logo.jpg" width="200" height="45" alt="Techie Amigoes" />
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const currentPath = location.pathname.replace(/\/$/, '') || '/';
  const [overNebula, setOverNebula] = useState(currentPath === '/');
  const headerRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        document.querySelector('.menu-toggle')?.focus();
      }
    };
    const onPointerDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onScroll = () => {
      if (currentPath !== '/') {
        setOverNebula(false);
        return;
      }
      setOverNebula(window.scrollY < Math.max(360, window.innerHeight * 0.72));
    };
    onScroll();
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('scroll', onScroll);
    };
  }, [currentPath]);

  const closeMenu = () => setOpen(false);

  return (
    <header className={'site-header' + (overNebula ? ' over-nebula' : '')} ref={headerRef}>
      <div className="container header-inner">
        <Brand />
        <nav aria-label="Main navigation" id="navigation" className={'navigation' + (open ? ' open' : '')}>
          <a href="/" aria-current={currentPath === '/' ? 'page' : undefined} onClick={closeMenu}>Home</a>
          <div className="nav-dropdown">
            <a href="/services" aria-current={currentPath.startsWith('/services') ? 'page' : undefined} onClick={closeMenu}>
              Services <span aria-hidden="true"><Icon name="chevron-down" size={14} /></span>
            </a>
            <div className="dropdown-panel">
              {services.map((s) => (
                <a key={s.slug} href={'/services/' + s.slug} onClick={closeMenu}>{s.title}</a>
              ))}
            </div>
            <div className="mobile-sublinks">
              {services.map((s) => (
                <a key={s.slug} href={'/services/' + s.slug} onClick={closeMenu}>{s.short}</a>
              ))}
            </div>
          </div>
          <a href="/work" aria-current={currentPath.startsWith('/work') ? 'page' : undefined} onClick={closeMenu}>Our Work</a>
          <a href="/about" aria-current={currentPath === '/about' ? 'page' : undefined} onClick={closeMenu}>About Us</a>
          <a className="button mobile-nav-cta" href="/contact" onClick={closeMenu}>
            Start a Project <Icon name="arrow-up-right" size={16} />
          </a>
        </nav>
        <a className="button small header-cta" href="/contact">
          Start a Project <Icon name="arrow-up-right" size={16} />
        </a>
        <ThemeToggle />
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
        >
          <span>{open ? 'Close' : 'Menu'}</span>
          <Icon name={open ? 'close' : 'menu'} size={18} />
        </button>
      </div>
    </header>
  );
}

function Mockup({ variant = 0, compact = false }) {
  const p = projects[variant % 3];
  return (
    <div className={'mockup scene-' + variant + (compact ? ' compact' : '')} role="img" aria-label={p.name + ' fictional concept: desktop and mobile interface preview'}>
      <div className="mock-window">
        <div className="window-bar"><i /><i /><i /><span>{p.name.toLowerCase()} · concept preview</span></div>
        <div className="mock-nav"><b>{p.name.toUpperCase()}<em>®</em></b><span>Discover &nbsp; About &nbsp; Contact <Icon name="arrow-up-right" size={16} /></span></div>
        {variant === 2 ? (
          <div className="dashboard">
            <aside>Overview<br /><br />Projects<br /><br />Analytics<br /><br />Settings</aside>
            <div>
              <small>YOUR WORK, IN FOCUS</small>
              <h4>A little clarity.<br />A lot of possibility.</h4>
              <div className="chart">{[30, 55, 43, 72, 59, 85, 96].map((h, i) => <i key={i} style={{ height: h + '%' }} />)}</div>
              <div className="mock-metrics"><span>Plan your day</span><span>Keep moving <Icon name="arrow-up-right" size={16} /></span></div>
            </div>
          </div>
        ) : (
          <div className="mock-body">
            <div>
              <small>{variant === 0 ? 'SPACES FOR A SLOWER LIFE' : 'THOUGHTFULLY MADE. EVERY DAY.'}</small>
              <h4>{variant === 0 ? <>Room to<br />feel at home.</> : <>Less, but<br />better.</>}</h4>
              <p>{variant === 0 ? 'Considered spaces. Meaningful living.' : 'Objects with purpose. Designed to stay.'}</p>
              <span className="mock-button">{variant === 0 ? 'Explore our spaces' : 'Shop the collection'} <Icon name="arrow-up-right" size={16} /></span>
            </div>
            <div className="mock-art"><div className="arch" /><div className="vase" /><div className="pedestal" /></div>
          </div>
        )}
      </div>
      <div className="mock-phone">
        <div className="phone-notch" />
        <small>{p.name.toUpperCase()}</small>
        <div className="phone-art" />
        <b>{variant === 2 ? 'Make space for great work.' : 'Made for your everyday.'}</b>
        <span>Explore <Icon name="arrow-up-right" size={16} /></span>
      </div>
    </div>
  );
}

function TechVisual({ kind = 0 }) {
  return (
    <div className={'tech-visual visual-' + kind} aria-hidden="true">
      <div className="visual-orbit" />
      <div className="visual-sheet">
        <div className="mini-top"><i /><i /><i /></div>
        {kind === 1 ? (
          <div className="product-tiles"><i /><i /><i /></div>
        ) : kind === 2 ? (
          <div className="code-lines">{'<build>'}<br />&nbsp; ideas.into(reality)<br />{'</build>'}</div>
        ) : kind === 3 ? (
          <div className="wireframes"><i /><i /><i /></div>
        ) : kind === 4 ? (
          <div className="shield"><Icon name="check" size={14} /></div>
        ) : kind === 5 ? (
          <div className="bars">{[35, 55, 46, 75, 90].map((h, i) => <i key={i} style={{ height: h + '%' }} />)}</div>
        ) : (
          <><div className="mini-title" /><div className="mini-copy" /><div className="mini-block" /></>
        )}
      </div>
      <span className="floating-icon"><Icon type={kind} /></span>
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
  const tags = ['Design + Development', 'Commerce + Conversion', 'Product + Engineering', 'Research + Experience', 'Care + Continuity', 'Search + Strategy'];
  return (
    <div className="services-list">
      {services.map((s, i) => (
        <a className="service-line" key={s.slug} href={'/services/' + s.slug} aria-label={'Explore ' + s.title}>
          <span className="service-line-number">0{i + 1}</span>
          <span className="service-line-icon"><Icon type={i} /></span>
          <div className="service-line-heading">
            <span>{tags[i]}</span>
            <h3>{s.title}</h3>
            <small className="service-audience">{s.audience}</small>
          </div>
          <div className="service-line-body">
            <p>{s.description}</p>
            <span className="service-scope-cue">Explore scope &amp; deliverables</span>
          </div>
          <span className="service-line-action" aria-hidden="true"><Icon name="arrow-up-right" size={22} /></span>
        </a>
      ))}
    </div>
  );
}

function ProjectGrid({ filter = 'All' }) {
  return (
    <div className="projects-grid">
      {projects
        .filter((p) => filter === 'All' || p.category === filter)
        .map((p) => (
          <article className="project-card reveal" key={p.slug}>
            <a className="project-image" href={'/work/' + p.slug}>
              <Mockup variant={projects.indexOf(p)} compact />
            </a>
            <div className="project-meta">
              <span>{p.category}</span>
              <span className="concept-label">Fictional concept</span>
            </div>
            <h3>
              <a href={'/work/' + p.slug}>
                {p.name} <span><Icon name="arrow-up-right" size={18} /></span>
              </a>
            </h3>
            <p>{p.description}</p>
            <p className="project-focus"><strong>UX focus:</strong> {p.focus}</p>
          </article>
        ))}
    </div>
  );
}

function ArticleGrid() {
  return (
    <div className="articles-grid">
      {articles.map((a, i) => (
        <article key={a.slug}>
          <a href={'/insights/' + a.slug} className={'article-image article-' + i}>
            <TechVisual kind={[0, 3, 1][i]} />
            <span>{['A better first impression.', 'Designed for people.', 'Your next storefront.'][i]}</span>
          </a>
          <p className="article-meta">{a.category} <span>· {a.time} min read</span></p>
          <h3><a href={'/insights/' + a.slug}>{a.title} <Icon name="arrow-up-right" size={16} /></a></h3>
          <p>{a.excerpt}</p>
          <a className="article-read-link" href={'/insights/' + a.slug}>Read guide <Icon name="arrow-up-right" size={15} /></a>
        </article>
      ))}
    </div>
  );
}

function Process() {
  return (
    <section className="container section" id="process">
      <Heading
        label="HOW WE WORK TOGETHER"
        title="From First Conversation to Launch."
        copy="A clear, step-by-step workflow so you always know what is happening, what we need from you, and what comes next."
      />
      <div className="process-grid">
        <span className="process-track" aria-hidden="true" />
        {steps.map(([t, c, output], i) => (
          <article key={t}>
            <span className="step-number">0{i + 1}</span>
            <Icon name={['search', 'design', 'code', 'rocket'][i]} />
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
    <section className="cta-section">
      <div className="container cta-inner">
        <div>
          <p className="eyebrow">READY WHEN YOU ARE</p>
          <h2>Have a Project in Mind?<br />Let&apos;s Plan Your Next Step.</h2>
          <p>Tell us what you are building—whether it&apos;s a new website, an online store, or a custom web app. We&apos;ll respond within 1 business day with honest recommendations and next steps.</p>
          <div className="actions">
            <a className="button white" href="/contact">
              Start Your Project <Icon name="arrow-up-right" size={16} />
            </a>
            <a className="light-link" href="mailto:techieamigoes@gmail.com">
              Email techieamigoes@gmail.com <Icon name="arrow-up-right" size={16} />
            </a>
          </div>
          <p className="cta-reassurance">Takes ~2 minutes · No obligation · Written scope before any commitment</p>
        </div>
        <div className="cta-art"><MotionMotif kind="launch" /></div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="container footer-grid">
        <div>
          <Brand />
          <p>Websites, e-commerce stores, and custom web applications designed and built around real business goals.</p>
          <a href="mailto:techieamigoes@gmail.com">techieamigoes@gmail.com <Icon name="arrow-up-right" size={16} /></a>
        </div>
        <div>
          <h3>Services</h3>
          {services.map((s) => (
            <a href={'/services/' + s.slug} key={s.slug}>{s.short}</a>
          ))}
        </div>
        <div>
          <h3>Company</h3>
          {[['About Us', '/about'], ['Our Work', '/work'], ['Our Process', '/about#process'], ['Tech Stack', '/services#technology'], ['Insights', '/insights'], ['Contact', '/contact']].map(([t, h]) => (
            <a key={h} href={h}>{t}</a>
          ))}
        </div>
        <div>
          <h3>Start a Conversation</h3>
          <p>Share your goals, timeline, or rough idea—we&apos;ll help you shape a practical starting scope.</p>
          <a className="footer-cta-link" href="/contact">Prepare a project brief <Icon name="arrow-up-right" size={16} /></a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Techie Amigoes</span>
        <div>
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms">Terms &amp; Conditions</a>
          <a href="#top">Back to top <Icon name="arrow-up" size={16} /></a>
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
        title="Technology Should Make Your Business Easier to Choose."
        copy="We combine conversion-aware UX, crisp UI craft, and dependable engineering—without agency fluff or surprise scope."
      />
      <div className="why-grid">
        <div className="why-main">
          <p>CLARITY OVER COMPLEXITY</p>
          <h3>Built around your goals, not templates.</h3>
          <p className="why-main-copy">Every layout decision, line of copy, and technical choice has one job: helping your visitors understand your offer and take the next step.</p>
          <TechVisual kind={2} />
        </div>
        {[
          ['Direct Access to Builders', 'Collaborate directly with the designers and developers shaping your product—no layers of account managers.'],
          ['Conversion-Aware UX', 'Clear messaging hierarchy, scannable sections, and friction-free enquiry or checkout flows built in from day one.'],
          ['Speed, Accessibility & SEO', 'Clean semantic markup, responsive layouts, and Core Web Vitals awareness included as standard.'],
          ['Transparent Scope & Care', 'Written milestones before build starts, clean handover documentation, and optional ongoing maintenance.'],
        ].map(([t, c], i) => (
          <article key={t}>
            <Icon name={['people', 'design', 'zap', 'shield'][i]} />
            <h3>{t}</h3>
            <p>{c}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function IndustriesSection() {
  return (
    <section className="container section">
      <Heading label="BUILT FOR YOUR WORLD" title="Digital Solutions Across Diverse Industries.">
        <MotionMotif kind="industries" />
      </Heading>
      <div className="industry-grid">
        {[
          ['Startups & Founders', 'Launch a credible MVP or flagship site that clearly communicates your value to early customers.'],
          ['Retail & E-commerce', 'Turn casual browsing into confident purchases with fast, mobile-ready storefronts.'],
          ['Education & Learning', 'Structure courses, resources, and admissions journeys so learners find answers fast.'],
          ['Healthcare & Wellness', 'Build calm, approachable patient information and appointment enquiry flows.'],
          ['Professional Services', 'Demonstrate expertise, answer buyer objections, and simplify consultation bookings.'],
          ['Real Estate', 'Showcase listings, neighbourhoods, and viewing enquiries cleanly on mobile and desktop.'],
          ['Hospitality & Travel', 'Highlight experiences and streamline booking enquiries across every device.'],
          ['Personal Brands', 'Create an authentic digital home that owns your message outside social algorithms.'],
        ].map(([t, c], i) => (
          <article key={t}>
            <Icon name={['rocket', 'cart', 'education', 'health', 'business', 'building', 'travel', 'person'][i]} />
            <h3>{t}</h3>
            <p>{c}</p>
          </article>
        ))}
      </div>
      <div className="inline-cta-bar">
        <p>Building in another sector? We tailor every structure to how your customers evaluate and buy.</p>
        <a className="text-link" href="/contact">Discuss your industry <Icon name="arrow-up-right" size={16} /></a>
      </div>
    </section>
  );
}

function TechStackSection() {
  return (
    <section className="container section stack-section" id="technology">
      <Heading
        label="MODERN FOUNDATION"
        title="Clean Tools. Reliable Performance."
        copy="This site runs on the modern web stack below. For client projects, we recommend the right CMS, commerce platform, or backend around your exact requirements."
      >
        <MotionMotif kind="stack" />
      </Heading>
      <div className="stack-grid">
        {[['code', 'HTML5'], ['paintbrush', 'CSS3'], ['file', 'JavaScript'], ['component', 'React'], ['zap', 'Vite']].map(([s, t]) => (
          <div key={t}>
            <b aria-hidden="true"><Icon name={s} size={27} /></b>
            <span>{t}</span>
          </div>
        ))}
      </div>
      <div className="stack-standards">
        {['Core Web Vitals Focus', 'Semantic & SEO Ready', 'WCAG Accessibility', 'Clean Ownership & Handover'].map((item) => (
          <span key={item}><Icon name="check" size={15} /> {item}</span>
        ))}
      </div>
    </section>
  );
}

function CommitmentSection() {
  return (
    <>
      <section className="commitment">
        <div className="container section commitment-grid">
          <div>
            <p className="eyebrow">OUR COMMITMENT TO YOU</p>
            <h2>Honest Work, Clear Scope, and Reliable Delivery.</h2>
            <p>We keep things transparent from the first call—sharing realistic timelines, clear deliverables, and practical technical guidance without inflated promises.</p>
            <ul>
              {['Written scope & milestones', 'Weekly progress visibility', 'Thoughtful responsive UX', 'Accessible, clean code', 'Post-launch care options'].map((t) => (
                <li key={t}><span><Icon name="check" size={13} /></span>{t}</li>
              ))}
            </ul>
          </div>
          <div className="commitment-art">
            <TechVisual kind={4} />
            <span>A shared vision.<br /><b>An accountable build.</b></span>
          </div>
        </div>
      </section>

      <section className="container partner-promise-section">
        <p className="eyebrow">EARLY PARTNER ADVANTAGE</p>
        <h2>Focused Attention for Every Project We Take On.</h2>
        <div className="partner-promise-box">
          <div className="promise-items">
            <div>
              <strong>Direct collaboration</strong>
              <p>Work directly with the people designing and engineering your website or app.</p>
            </div>
            <div>
              <strong>Transparent milestones</strong>
              <p>Review live staging builds at every stage before anything goes public.</p>
            </div>
            <div>
              <strong>No padded retainers</strong>
              <p>Clear project quotes and honest advice on what to build now versus later.</p>
            </div>
          </div>
          <a className="button" href="/contact">
            Request a Discovery Call <Icon name="arrow-up-right" size={16} />
          </a>
        </div>
      </section>
    </>
  );
}

function FAQSection() {
  return (
    <section className="soft-section">
      <div className="container section faq-layout">
        <div>
          <p className="eyebrow">CLEAR ANSWERS</p>
          <h2>Questions?<br />We&apos;ve Got Answers.</h2>
          <p>Planning a website or custom build often starts with a few practical questions. Want to learn how we work?</p>
          <a className="text-link" href="/about">See our process &amp; approach <Icon name="arrow-up-right" size={16} /></a>
        </div>
        <div className="faq-list">
          {questions.map(([q, a]) => (
            <details key={q} name="faq">
              <summary>{q}<span aria-hidden="true"><Icon name="plus" size={20} /></span></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Home() {
  return <NebulaHero />;
}

function PageIntro({ label, title, copy, prevHref = '/', prevLabel = 'Previous Page' }) {
  const handleBack = (e) => {
    if (typeof window !== 'undefined' && window.history.length > 1 && document.referrer.startsWith(location.origin)) {
      e.preventDefault();
      window.history.back();
    }
  };
  return (
    <section className="container page-intro">
      <a className="prev-page-btn" href={prevHref} onClick={handleBack}>
        <Icon name="arrow-left" size={15} /> {prevLabel}
      </a>
      <p className="eyebrow">{label}</p>
      <h1>{title}</h1>
      {copy && <p>{copy}</p>}
    </section>
  );
}

function PagePager({ prev, next }) {
  return (
    <nav className="container page-pager" aria-label="Page navigation">
      {prev ? (
        <a className="pager-btn pager-prev" href={prev.href}>
          <Icon name="arrow-left" size={16} />
          <span>
            <small>Previous Page</small>
            <b>{prev.label}</b>
          </span>
        </a>
      ) : (
        <span />
      )}
      {next && (
        <a className="pager-btn pager-next" href={next.href}>
          <span>
            <small>Next Page</small>
            <b>{next.label}</b>
          </span>
          <Icon name="arrow-up-right" size={16} />
        </a>
      )}
    </nav>
  );
}

function Work() {
  const [filter, setFilter] = useState('All');
  return (
    <>
      <PageIntro
        label="OUR WORK / CONCEPT EXPLORATIONS"
        title="Ideas made tangible."
        copy="Three fictional concepts exploring different business needs. These are design demonstrations, not completed client commissions."
        prevHref="/services"
      />
      <section className="container section page-content">
        <div className="filters" aria-label="Filter projects">
          {['All', ...projects.map((p) => p.category)].map((t) => (
            <button key={t} type="button" aria-pressed={t === filter} onClick={() => setFilter(t)}>{t}</button>
          ))}
        </div>
        <ProjectGrid filter={filter} />
      </section>
      <PagePager
        prev={{ href: '/services', label: 'Services' }}
        next={{ href: '/about', label: 'About Us' }}
      />
      <CTA />
    </>
  );
}

function Contact() {
  return (
    <>
      <PageIntro
        label="LET'S BUILD WHAT'S NEXT"
        title="Big possibilities. One clear conversation."
        copy="Share a few lines about your project, goals, and timeline—we respond within 1 business day."
        prevHref="/about"
      />
      <section className="container contact-layout section page-content">
        <div>
          <h2>Your next chapter starts here.</h2>
          <p>Have a full brief ready, or still narrowing down your options? Either way, we&apos;d love to help you map out a practical first step.</p>
          <a className="contact-email" href="mailto:techieamigoes@gmail.com">
            techieamigoes@gmail.com <Icon name="arrow-up-right" size={16} />
          </a>
          <div className="contact-note">
            <Icon type={4} />
            <h3>What happens next?</h3>
            <p>Send your enquiry via the form or email. We&apos;ll review your goals, suggest a quick discovery call if helpful, and agree on a clear written scope before any work begins.</p>
          </div>
        </div>
        <ContactForm services={services} />
      </section>
      <PagePager
        prev={{ href: '/about', label: 'About Us' }}
        next={{ href: '/', label: 'Home (Intro)' }}
      />
    </>
  );
}

function About() {
  return (
    <>
      <PageIntro
        label="ABOUT TECHIE AMIGOES"
        title="Your ideas. Our technology. A shared ambition."
        copy="We turn your ideas into fast, thoughtful digital experiences that help your business grow."
        prevHref="/work"
      />
      <section className="container about-split section page-content">
        <div>
          <h2>Technology with people at the centre.</h2>
          <p>Techie Amigoes is a technology partner for individuals, founders and businesses building their digital presence. We bring thoughtful design and practical development together, from an initial website to a more ambitious digital product.</p>
          <h3>One team, working with you.</h3>
          <p>Our approach connects strategy, interface design and development. We begin with your audience, priorities and the experience you want to create.</p>
          <h3>Clear thinking. Shared progress.</h3>
          <p>We believe in accessible experiences, understandable decisions and a scope everyone can work from. We keep the conversation open as your project takes shape.</p>
          <a className="button" href="/contact">Meet us through your next project <Icon name="arrow-up-right" size={16} /></a>
        </div>
        <Illustration kind="collaboration" className="about-illustration" />
      </section>
      <WhySection />
      <Purpose />
      <CommitmentSection />
      <div className="soft-section"><Process /></div>
      <PagePager
        prev={{ href: '/work', label: 'Our Work' }}
        next={{ href: '/contact', label: 'Start a Project' }}
      />
      <CTA />
    </>
  );
}

function Detail({ kind, slug }) {
  const list = kind === 'services' ? services : kind === 'work' ? projects : articles;
  const item = list.find((x) => x.slug === slug);
  if (!item) return <NotFound />;
  return (
    <>
      <PageIntro
        label={kind === 'work' ? item.category + ' / FICTIONAL CONCEPT' : kind === 'insights' ? item.category + ' / ' + item.time + ' MIN READ' : 'OUR SERVICES'}
        title={item.title || item.name}
        copy={item.description || item.excerpt}
        prevHref={'/' + kind}
      />
      <section className="container section page-content detail-layout">
        <div className="detail-main">
          {kind === 'services' ? (
            <>
              <TechVisual kind={services.indexOf(item)} />
              <h2>Made around your business.</h2>
              <p>{item.description} We start by understanding your audience, goals and current setup, then agree a practical scope and technical approach with you.</p>
              <h3>What we can plan together</h3>
              <ul>{item.items.map((t) => <li key={t}>{t}</li>)}</ul>
              <h3>A clear path from brief to launch</h3>
              <p>We agree requirements first, shape the design with your feedback, then build and review across relevant screen sizes. Integrations, content ownership, maintenance and handover are discussed before work begins.</p>
              <h3>Define success before we start</h3>
              <p>Share your priorities, your audience and the tasks your website or product needs to support. We can identify essential features, plan the content and separate launch requirements from later improvements.</p>
            </>
          ) : kind === 'work' ? (
            <>
              <Mockup variant={projects.indexOf(item)} />
              <p className="disclosure">Fictional concept project. No client engagement, launch or measured business results are claimed.</p>
              <h2>{item.name}: the design brief</h2>
              <p>{item.brief}</p>
              <h3>The approach</h3>
              <p>{item.approach}</p>
              <h3>Designed to explore</h3>
              <ul>{item.items.map((t) => <li key={t}>{t}</li>)}</ul>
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
              <h2>Start with your next useful step</h2>
              <p>Write down your audience, the main task they need to complete and the outcome you want. A useful website brief starts with those three things.</p>
            </>
          )}
        </div>
        <aside className="detail-aside">
          <p className="eyebrow">YOUR NEXT CHAPTER</p>
          <h3>Let&apos;s put your ideas to work.</h3>
          <p>Share your goals and we&apos;ll help shape a practical starting point.</p>
          <a className="button" href="/contact">Start a Project <Icon name="arrow-up-right" size={16} /></a>
          <a className="text-link" href={'/' + kind}><Icon name="arrow-left" size={16} /> Back to {kind === 'work' ? 'our work' : kind}</a>
        </aside>
      </section>
      <CTA />
    </>
  );
}

function Legal({ terms }) {
  const content = terms
    ? [
        ['Using this website', 'This website introduces Techie Amigoes and its services. You may browse the content and contact us to discuss a project. Do not misuse the website, interfere with its operation or submit unlawful material.'],
        ['Project agreements', 'Website content is general information, not a binding quotation. Project scope, deliverables, fees, schedule, intellectual property, revisions and support must be agreed separately in writing before work starts.'],
        ['Concept work and content', 'Portfolio concepts are fictional design demonstrations and do not represent commissioned client work or measured outcomes. Site text, visual concepts and branding may not be republished as your own. Third-party marks remain the property of their owners.'],
        ['External services', 'Email and external links are provided for convenience. Those services operate under their own terms. We cannot guarantee the availability of this website or third-party services.'],
        ['Questions', 'Contact techieamigoes@gmail.com for questions or a project-specific agreement. Nothing here excludes rights that cannot lawfully be excluded.'],
      ]
    : [
        ['Information you choose to share', 'The enquiry form prepares a draft in your email application. Your entries are not submitted to or stored by this website. If you send the draft, Techie Amigoes receives the information you include by email. Avoid sending passwords or sensitive personal information.'],
        ['How enquiry information is used', 'Information you send is used to respond, understand your requirements and discuss potential work. Gmail and your chosen email provider process messages under their own privacy policies.'],
        ['Cookies and technical information', 'This version does not use analytics, advertising cookies or website accounts. Your light or dark theme preference is saved in local storage on your device. The hosting provider may process technical request information to operate and protect the site. Google Fonts may receive standard connection information when typography loads.'],
        ['Retention and your choices', 'Correspondence is kept as needed for the conversation and any resulting business relationship or applicable obligations. Email us to ask about access, correction or deletion of information you have shared.'],
        ['Contact', 'For privacy questions, email techieamigoes@gmail.com. This notice should be reviewed if analytics, direct form submission or other processing services are added.'],
      ];
  return (
    <>
      <PageIntro label="WEBSITE INFORMATION" title={terms ? 'Terms & Conditions' : 'Privacy Policy'} copy="Last updated: 15 November 2026" />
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
      <PageIntro label="404 / PAGE NOT FOUND" title="Let's get you back on track." copy="This page doesn't exist. Explore our services or tell us what you have in mind." />
      <div className="container section">
        <a className="button" href="/">Back to Home <Icon name="arrow-up-right" size={16} /></a>
      </div>
    </>
  );
}

export default function App() {
  useScrollMotion();
  const path = location.pathname.replace(/\/$/, '') || '/';
  const parts = path.split('/').filter(Boolean);
  const page =
    path === '/' ? <Home /> :
    path === '/services' ? (
      <>
        <PageIntro
          label="OUR SERVICES"
          title="The right technology for your next move."
          copy="Explore our capabilities. Scope and technology are selected around your project requirements."
          prevHref="/"
        />
        <div className="trust-strip">
          <div className="container">
            {['Direct Builder Collaboration', 'Scope Agreed Upfront', 'Mobile-First & Accessible', 'Post-Launch Care & Handover'].map((t, i) => (
              <div key={t}>
                <Icon name={['people', 'target', 'mobile', 'shield'][i]} />
                <span>{t}</span>
              </div>
            ))}
          </div>
        </div>
        <section className="container section page-content"><ServicesList /></section>
        <ScrollRibbon />
        <IndustriesSection />
        <TechStackSection />
        <FAQSection />
        <PagePager
          prev={{ href: '/', label: 'Home (Intro)' }}
          next={{ href: '/work', label: 'Our Work' }}
        />
        <CTA />
      </>
    ) :
    path === '/work' ? <Work /> :
    path === '/about' ? <About /> :
    path === '/contact' ? <Contact /> :
    path === '/insights' ? (
      <>
        <PageIntro
          label="INSIGHTS & RESOURCES"
          title="A little clarity for your digital journey."
          copy="Practical reading for businesses thinking about what to build next."
          prevHref="/about"
        />
        <section className="container section page-content"><ArticleGrid /></section>
        <PagePager
          prev={{ href: '/about', label: 'About Us' }}
          next={{ href: '/contact', label: 'Start a Project' }}
        />
        <CTA />
      </>
    ) :
    path === '/privacy' ? <Legal /> :
    path === '/terms' ? <Legal terms /> :
    parts.length === 2 && ['services', 'work', 'insights'].includes(parts[0]) ? <Detail kind={parts[0]} slug={parts[1]} /> :
    <NotFound />;

  useEffect(() => {
    const list = parts[0] === 'services' ? services : parts[0] === 'work' ? projects : articles;
    const detail = parts.length === 2 ? list.find((item) => item.slug === parts[1]) : null;
    const [routeTitle, routeDescription] = routeMeta[path] || ['Page Not Found', 'Explore Techie Amigoes services, design concepts, and project guides.'];
    document.title = (detail?.title || detail?.name || routeTitle) + ' | Techie Amigoes';
    const description = detail?.description || detail?.excerpt || routeDescription;
    for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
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

  const isSubpage = path !== '/';

  return (
    <div id="top" className={isSubpage ? 'subpage-shell' : ''}>
      {isSubpage && <CrownSplashBackground />}
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <div className="reading-progress" aria-hidden="true" />
      <main id="main">{page}</main>
      <Footer />
    </div>
  );
}
