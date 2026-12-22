import { useEffect, useState } from 'react';
import { useTheme } from '../../theme';

const links = [['home-lab', 'Home lab'], ['projects', 'Projects'], ['about-me', 'About'], ['contact', 'Contact']];

const Sun = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" />
  </svg>
);

const Moon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
  </svg>
);

// The section being read, so the pinned menu can mark it.
function useCurrentSection() {
  const [current, setCurrent] = useState(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const passed = links.filter(([id]) => document.getElementById(id)?.getBoundingClientRect().top <= window.innerHeight * 0.4);
      // The last section is short and may never reach the line, so the end of the page counts as being in it.
      const atEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setCurrent((atEnd ? links : passed).at(-1)?.[0] || null);
    };
    const queue = () => { frame = frame || requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, []);

  return current;
}

export default function Navbar() {
  const [theme, toggleTheme] = useTheme();
  const current = useCurrentSection();
  const other = theme === 'dark' ? 'light' : 'dark';

  return (
    <header className="site-header">
      <div className="shell">
        <a className="wordmark" href="#home" aria-label="Nathan Ceci, back to top">Nathan Ceci<span aria-hidden="true">.</span></a>
        <nav aria-label="Main navigation">
          {links.map(([id, name]) => <a key={id} href={`#${id}`} aria-current={current === id ? 'location' : undefined}>{name}</a>)}
        </nav>
        <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${other} theme`} title={`Switch to ${other} theme`}>
          {theme === 'dark' ? <Sun /> : <Moon />}
        </button>
      </div>
    </header>
  );
}
