import { useEffect, useState } from 'react';

function getTheme() {
  try {
    const saved = localStorage.getItem('techieamigoes_theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export default function Header() {
  const [theme, setTheme] = useState(getTheme);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#050913' : '#f2f7ff';
    try { localStorage.setItem('techieamigoes_theme', theme); } catch { /* Theme still works without storage. */ }
  }, [theme]);

  useEffect(() => {
    function closeMenu(event) {
      if (event.type === 'resize' && window.innerWidth <= 900) return;
      if (event.type === 'keydown' && event.key !== 'Escape') return;
      setMenuOpen(false);
      if (event.type === 'keydown' && menuOpen) document.getElementById('menu-button').focus();
    }
    window.addEventListener('keydown', closeMenu);
    window.addEventListener('resize', closeMenu);
    return () => {
      window.removeEventListener('keydown', closeMenu);
      window.removeEventListener('resize', closeMenu);
    };
  }, [menuOpen]);

  return <header className="site-header" id="top">
    <div className="container header-inner">
      <a href="#top" aria-label="TechieAmigoes home">
        <img className="logo" src={theme === 'light' ? '/techieamigoes-logo-light.png' : '/techieamigoes-logo.jpg'} alt="TechieAmigoes — building ideas into reality" width="230" height="51" />
      </a>
      <nav id="navigation" className={menuOpen ? 'navigation is-open' : 'navigation'} aria-label="Main navigation"
        onClick={() => setMenuOpen(false)}>
        <a href="#services">Services</a>
        <a href="#industries">Industries</a>
        <a href="#process">Our process</a>
        <a href="#faq">FAQ</a>
        <a className="nav-contact" href="#contact">Let’s talk ↗</a>
      </nav>
      <div className="header-actions">
        <button className="icon-button" type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
          <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
            {theme === 'dark' ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></> : <path d="M20.5 14A8.5 8.5 0 0 1 10 3.5 8.5 8.5 0 1 0 20.5 14Z" />}
          </svg>
        </button>
        <button id="menu-button" className="menu-button" type="button" aria-controls="navigation"
          aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'}</button>
      </div>
    </div>
  </header>;
}
