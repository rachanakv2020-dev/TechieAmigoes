import { Suspense, lazy, useEffect, useState } from 'react';

const RibbonGlow = lazy(() => import('./originkit/ui/ribbon-glow'));

export default function ServicesBackground() {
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

  if (reducedMotion) return null;

  return (
    <div className={'services-tunnel-background theme-' + theme} aria-hidden="true">
      <Suspense fallback={null}>
        <RibbonGlow
          background={theme === 'dark' ? '#070A12' : '#EFEAE2'}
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
    </div>
  );
}
