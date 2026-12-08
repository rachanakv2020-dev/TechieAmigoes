import { Suspense, lazy, useEffect, useState } from 'react';
import Icon from './Icon';

const RibbonGlow = lazy(() => import('./originkit/ui/ribbon-glow'));

export default function NebulaHero({ visual }) {
  const [theme, setTheme] = useState('light');
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const syncTheme = () => setTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReducedMotion(mq.matches);
    syncMotion();
    mq.addEventListener('change', syncMotion);

    return () => {
      observer.disconnect();
      mq.removeEventListener('change', syncMotion);
    };
  }, []);

  return (
    <section className="hero-section" aria-label="Techie Amigoes introduction">
      {!reducedMotion && (
        <div className="hero-ambient" aria-hidden="true">
          <Suspense fallback={null}>
            <RibbonGlow
              background={theme === 'dark' ? '#070A12' : '#F7F4EE'}
              color1="#2FD3F2"
              color2="#7B61FF"
              speed={50}
              size={100}
              angle={-180}
              hover={100}
              reach={240}
              style={{ minWidth: 0, minHeight: 0 }}
            />
          </Suspense>
          <div className="hero-ribbon-scrim" />
        </div>
      )}

      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-dot" aria-hidden="true" />
            TECHIE AMIGOES · DIGITAL STUDIO
          </p>
          <h1>
            Digital experiences with{' '}
            <span className="serif-accent">a human point of view.</span>
          </h1>
          <p className="hero-lead">
            We bring strategy, thoughtful design, and dependable engineering together to help
            ambitious businesses launch fast websites, online stores, and custom web apps.
          </p>
          <div className="actions">
            <a className="button primary" href="/contact">
              Start a project <Icon name="arrow-up-right" size={16} />
            </a>
            <a className="button secondary" href="/services">
              See services <Icon name="arrow-up-right" size={16} />
            </a>
          </div>
          <ul className="hero-principles" aria-label="How we work">
            <li>Direct builder collaboration</li>
            <li>Written scope upfront</li>
            <li>1-business-day reply</li>
          </ul>
        </div>

        <div className="hero-visual">{visual}</div>
      </div>
    </section>
  );
}
