import Header from './components/Header';
import ContactForm from './components/ContactForm';
import WebsitePreview from './components/WebsitePreview';
import StartupIntro from './components/StartupIntro';

// Keep section links consistent, including links to the sticky header.
function handleSectionLink(event) {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const target = document.getElementById(link.hash.slice(1));
  if (!target) return;
  event.preventDefault();
  const offset = document.querySelector('.site-header').offsetHeight + 20;
  const top = link.hash === '#top' ? 0 : Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);
  window.scrollTo({ top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  window.history.replaceState(null, '', link.hash);
  const focusTarget = link.hash === '#top' ? target.querySelector('a') : target;
  if (!focusTarget.hasAttribute('tabindex')) focusTarget.setAttribute('tabindex', '-1');
  focusTarget.focus({ preventScroll: true });
}

// Edit these lists to update the services and process shown on the page.
const services = [
  { title: 'Business websites', description: 'A professional home for your business, with clear services, your story, and an easy way to get in touch.' },
  { title: 'Landing pages', description: 'Give your product or idea a focused page with a clear next step.' },
  { title: 'Portfolio websites', description: 'Bring your work, experience, and personality together in one place.' },
];

const steps = [
  { title: 'Discover', description: 'We learn about your business, customers, and what success means to you.' },
  { title: 'Design', description: 'We shape the structure, content, and visual direction around your brand.' },
  { title: 'Develop', description: 'We build a responsive website, keeping you involved as it takes shape.' },
  { title: 'Review & launch', description: 'We review the details together and prepare your website for launch.' },
];

const questions = [
  { question: 'Do you work with my type of business?', answer: 'We build websites for businesses across industries, including retail, hospitality, education, professional services, and travel. Your audience and requirements shape the project.' },
  { question: 'Can I start with just an idea?', answer: 'Yes. Share what you have in mind and we can help you work out the pages and content you need.' },
  { question: 'Will my website work on phones?', answer: 'Yes. We design layouts for phones, tablets, and desktop screens.' },
  { question: 'Can you improve my existing website?', answer: 'Share your current site and the changes you need. We can review it together and discuss the next steps.' },
];

export default function App() {
  return <div onClick={handleSectionLink}>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header />

    <main id="main">
      <div className="hero-area">
      <StartupIntro />
      <section className="container hero">
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow"><span aria-hidden="true" /> YOUR BUSINESS. YOUR NEXT CHAPTER.</p>
          <h1>Your business deserves <span>a remarkable website.</span></h1>
          <p className="hero-copy">From your first big idea to an established business, we create websites that tell your story, connect with your customers, and make the next step easy.</p>
          <div className="hero-actions">
            <a className="button" href="#contact">Let’s build your website ↗</a>
            <a className="text-link" href="#services">Explore our services ↓</a>
          </div>
          <p className="hero-note">Personal attention. Clear communication. Built around you.</p>
        </div>
        <WebsitePreview />
      </section>
      </div>

      <div className="container studio-line" aria-label="Our approach">
        <span>GOOD DESIGN IS GOOD BUSINESS</span>
        <p>Responsive by design</p><p>Clear, useful content</p><p>Your brand at the centre</p>
      </div>

      <section className="container section" id="services">
        <p className="eyebrow">01 / What we do</p>
        <h2>One team for the website you need.</h2>
        <p className="section-copy">A fresh start, a new offer, or a better way to show your work. We shape the website around what your business needs.</p>
        <div className="service-list">
          {services.map((service, index) => <article className="service-row" key={service.title}>
            <h3><span className="service-number">0{index + 1}</span>{service.title}</h3>
            <p>{service.description}</p>
            <a className="text-link" href="#contact">Let’s talk ↗</a>
          </article>)}
        </div>
      </section>

      <section className="industry-band" id="industries">
        <div className="container industry-layout">
          <div><p className="eyebrow">Different industries. The same care.</p><h2>Whatever you do,<br />let’s put it online.</h2><p>Every business has a different story. Your website should reflect yours.</p><a className="text-link" href="#contact">Tell us about your business ↗</a></div>
          <ul className="industry-list">{['Retail & local businesses', 'Restaurants & hospitality', 'Education & training', 'Professional services', 'Travel & experiences', 'Startups & personal brands'].map((industry) => <li key={industry}><span>{industry}</span><span aria-hidden="true">↗</span></li>)}</ul>
        </div>
      </section>

      <section className="container section why-section" id="about">
        <div><p className="eyebrow">A partner, from the first conversation</p><h2>Small team.<br />Big care for the details.</h2><p className="section-copy">We are TechieAmigoes. We work closely with you to understand what makes your business different, then turn that understanding into a thoughtful digital experience.</p><a className="text-link" href="#contact">Get to know us through your next project ↗</a></div>
        <div className="benefit-list">
          <div><span>01</span><h3>Your brand, thoughtfully expressed</h3><p>A clear visual identity and a message that feels like your business.</p></div>
          <div><span>02</span><h3>A good experience on every screen</h3><p>Layouts that make your content easy to explore on phones and desktops.</p></div>
          <div><span>03</span><h3>A process you can be part of</h3><p>Clear decisions, honest conversations, and room for your feedback.</p></div>
        </div>
      </section>

      <section className="container section" id="process">
        <p className="eyebrow">02 / How we work</p>
        <h2>Your idea, shaped into a website.</h2>
        <p className="section-copy">You stay involved. We keep the work understandable and the next step clear.</p>
        <div className="grid">
          {steps.map((step, index) => <article className="step" key={step.title}>
            <span className="number">0{index + 1}</span>
            <h3>{step.title}</h3><p>{step.description}</p>
          </article>)}
        </div>
      </section>

      <section className="container section" id="faq">
        <p className="eyebrow">03 / Before we begin</p>
        <h2>Good questions, clear answers.</h2>
        <div className="faq-list">
          {questions.map(({ question, answer }) => <details key={question} name="faq">
            <summary>{question}</summary><p>{answer}</p>
          </details>)}
        </div>
      </section>

      <section className="container section" id="contact">
        <div className="contact-banner">
          <div className="contact-banner-copy">
            <p className="eyebrow">FROM A FIRST IDEA TO YOUR NEXT CHAPTER</p>
            <h2>Good things start<br />with <span>a conversation.</span></h2>
            <p>Tell us what you’re building. We’ll help you find the right direction for your website.</p>
          </div>
          <div className="contact-banner-action">
            <a className="button" href="#project-form">Share your idea <span aria-hidden="true">↗</span></a>
            <span>Your business. Your vision. Our attention.</span>
          </div>
        </div>
        <div className="contact-layout">
          <div>
            <p className="eyebrow">04 / Let’s build something</p>
            <h2>Tell us about your next website.</h2>
            <p>Start with your idea, your audience, and what you want your website to do.</p>
            <a className="contact-email" href="mailto:techieamigoes@gmail.com">techieamigoes@gmail.com ↗</a>
            <p><a className="text-link" href="https://mail.google.com/mail/?view=cm&fs=1&to=techieamigoes%40gmail.com" target="_blank" rel="noopener noreferrer">Contact us in Gmail ↗</a></p>
            <p className="muted">Have an idea? Fill in the form to prepare an email to our team, or contact us directly.</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>

    <footer className="footer">
      <div className="container footer-main">
      <div className="footer-about">
        <strong className="footer-brand">Techie<span>Amigoes</span></strong>
        <p>We design and build business websites, landing pages, and portfolios that bring your ideas to life.</p>
      </div>
      <nav className="footer-nav" aria-label="Footer navigation"><span>Explore</span><a href="#services">Our services</a><a href="#industries">Industries</a><a href="#process">Our process</a><a href="#faq">FAQs</a></nav>
      <div className="footer-contact"><span>Let’s create something together</span><a href="mailto:techieamigoes@gmail.com">techieamigoes@gmail.com ↗</a><p>Your business. A website that feels like you.</p></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} TechieAmigoes</span><a href="#top">Back to top ↑</a></div>
    </footer>
  </div>;
}
