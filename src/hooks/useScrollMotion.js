import { useEffect } from 'react';

const clamp = value => Math.max(0, Math.min(1, value));

export default function useScrollMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let stop = () => {};

    function setup() {
      stop();
      if (preference.matches) {
        root.dataset.motion = 'reduced';
        return;
      }
      root.dataset.motion = 'active';
      let frame = 0;
      let disposed = false;
      const illustrations = [...document.querySelectorAll('.team-illustration')];
      const ribbons = [...document.querySelectorAll('.motion-ribbon')];
      const timelines = [...document.querySelectorAll('.process-grid')];
      const scenes = [...document.querySelectorAll('.motion-scene')];
      const iconItems = [...document.querySelectorAll('.service-line-icon, .industry-grid article > svg, .stack-grid > div > b')];
      const reveals = [...document.querySelectorAll('.section-heading > div, .purpose-copy, .service-line, .industry-grid article, .why-grid > article, .project-card, .articles-grid > article')];
      reveals.forEach((element, index) => {
        element.classList.add('scroll-reveal');
        element.style.setProperty('--reveal-delay', (index % 3) * 45 + 'ms');
      });
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.06, rootMargin: '0px 0px -25px 0px' });
      reveals.forEach(element => observer.observe(element));

      function update() {
        frame = 0;
        if (disposed) return;
        const height = innerHeight;
        const narrow = innerWidth <= 650;
        const distance = root.scrollHeight - root.clientHeight;
        root.style.setProperty('--page-progress', distance > 0 ? clamp(scrollY / distance).toFixed(4) : '0');
        // Read geometry first, then write transforms to avoid repeated layout work.
        const figures = illustrations.map(element => ({element, rect: element.getBoundingClientRect()}));
        const strips = ribbons.map(element => ({element, rect: element.getBoundingClientRect()}));
        const tracks = timelines.map(element => ({element, rect: element.getBoundingClientRect()}));
        const motifs = scenes.map(element => ({element, rect: element.getBoundingClientRect()}));
        // Read a stable parent so the icon's own transform never affects its position calculation.
        const icons = iconItems.map(element => ({element, rect: element.parentElement.getBoundingClientRect()}));
        figures.forEach(({element, rect}) => {
          if (rect.bottom < -120 || rect.top > height + 120) return;
          const phase = Math.max(-1, Math.min(1, ((rect.top + rect.height / 2) - height / 2) / height));
          element.style.setProperty('--illustration-y', (phase * (narrow ? 12 : 28)).toFixed(2) + 'px');
          element.style.setProperty('--illustration-turn', (phase * (narrow ? 0.4 : 0.8)).toFixed(3) + 'deg');
          element.style.setProperty('--accent-x', (phase * (narrow ? 12 : 30)).toFixed(2) + 'px');
          element.style.setProperty('--accent-turn', (phase * 14).toFixed(2) + 'deg');
        });
        strips.forEach(({element, rect}) => {
          if (rect.bottom < 0 || rect.top > height) return;
          const progress = clamp((height - rect.top) / (height + rect.height));
          element.style.setProperty('--ribbon-x', (-progress * (narrow ? 130 : 280)).toFixed(2) + 'px');
        });
        tracks.forEach(({element, rect}) => {
          const progress = clamp((height * 0.78 - rect.top) / (rect.height + height * 0.22));
          element.style.setProperty('--process-progress', progress.toFixed(4));
          element.querySelectorAll('article').forEach((step, index) => {
            step.classList.toggle('step-active', progress > (index + 0.2) / 4);
          });
        });
        motifs.forEach(({element, rect}) => {
          if (rect.bottom < -100 || rect.top > height + 100) return;
          const phase = Math.max(-1, Math.min(1, (height / 2 - rect.top - rect.height / 2) / (height * 0.65)));
          element.style.setProperty('--motif-shift', (phase * (narrow ? 19 : 32)).toFixed(2) + 'px');
          element.style.setProperty('--motif-turn', (phase * 24).toFixed(2) + 'deg');
          element.style.setProperty('--motif-path', (phase * 100).toFixed(2));
        });
        icons.forEach(({element, rect}, index) => {
          if (rect.bottom < -80 || rect.top > height + 80) return;
          const phase = Math.max(-1, Math.min(1, (height / 2 - rect.top - rect.height / 2) / height));
          const direction = index % 2 === 0 ? 1 : -1;
          element.style.setProperty('--icon-rise', (phase * (narrow ? 10 : 19)).toFixed(2) + 'px');
          element.style.setProperty('--icon-lean', (phase * 15 * direction).toFixed(2) + 'deg');
        });
      }
      function schedule() {
        if (!frame) frame = requestAnimationFrame(update);
      }
      addEventListener('scroll', schedule, { passive: true });
      addEventListener('resize', schedule);
      // Image loading and font swaps can alter section offsets.
      const resizeObserver = new ResizeObserver(schedule);
      resizeObserver.observe(document.body);
      schedule();
      stop = () => {
        disposed = true;
        cancelAnimationFrame(frame);
        observer.disconnect();
        resizeObserver.disconnect();
        removeEventListener('scroll', schedule);
        removeEventListener('resize', schedule);
        root.style.removeProperty('--page-progress');
        illustrations.forEach(element => ['--illustration-y', '--illustration-turn', '--accent-x', '--accent-turn'].forEach(name => element.style.removeProperty(name)));
        ribbons.forEach(element => element.style.removeProperty('--ribbon-x'));
        scenes.forEach(element => ['--motif-shift', '--motif-turn', '--motif-path'].forEach(name => element.style.removeProperty(name)));
        iconItems.forEach(element => ['--icon-rise', '--icon-lean'].forEach(name => element.style.removeProperty(name)));
        timelines.forEach(element => {
          element.style.removeProperty('--process-progress');
          element.querySelectorAll('article').forEach(step => step.classList.remove('step-active'));
        });
        reveals.forEach(element => element.classList.remove('scroll-reveal', 'is-revealed'));
      };
    }
    setup();
    preference.addEventListener('change', setup);
    return () => {
      stop();
      preference.removeEventListener('change', setup);
      delete root.dataset.motion;
    };
  }, []);
}
