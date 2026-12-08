import { useEffect, useState } from 'react';
import Icon from './Icon';

const key = 'techieamigoes_theme';

export default function ThemeToggle() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const system = window.matchMedia('(prefers-color-scheme: dark)');
    function apply(next) {
      document.documentElement.dataset.theme = next;
      const meta = document.getElementById('theme-color-meta');
      if (meta) meta.setAttribute('content', next === 'dark' ? '#070A12' : '#F7F4EE');
      setTheme(next);
    }
    function sync() {
      let saved;
      try {
        saved = localStorage.getItem(key);
      } catch {
        /* Use system preference when storage is unavailable. */
      }
      const next = saved === 'dark' || saved === 'light' ? saved : system.matches ? 'dark' : 'light';
      apply(next);
    }
    sync();
    system.addEventListener('change', sync);
    window.addEventListener('storage', sync);
    return () => {
      system.removeEventListener('change', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    const meta = document.getElementById('theme-color-meta');
    if (meta) meta.setAttribute('content', next === 'dark' ? '#070A12' : '#F7F4EE');
    try {
      localStorage.setItem(key, next);
    } catch {
      /* The toggle still works without persistence. */
    }
    setTheme(next);
  }

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      aria-pressed={theme === 'dark'}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={19} />
    </button>
  );
}
