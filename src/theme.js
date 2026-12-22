import { useEffect, useState } from 'react';

// Dark is the default for everyone. Only a choice of light is saved, and going back to dark clears it.
// public/index.html reads the same key before the page paints, so keep the two in step.
const KEY = 'theme';
const COLOURS = { dark: '#131512', light: '#f5f2ea' };

function savedTheme() {
  try {
    return localStorage.getItem(KEY) === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

function saveTheme(theme) {
  try {
    if (theme === 'light') localStorage.setItem(KEY, theme);
    else localStorage.removeItem(KEY);
  } catch {
    // Storage can be blocked (private browsing). The choice still applies for this visit.
  }
}

export function useTheme() {
  const [theme, setTheme] = useState(savedTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', COLOURS[theme]);
  }, [theme]);

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    saveTheme(next);
  };

  return [theme, toggle];
}
