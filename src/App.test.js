import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act } from 'react';
import fs from 'fs';
import path from 'path';
import App from './App';
import Home from './Pages/Home';
import Projects from './Pages/Projects';
import AboutMe from './Pages/AboutMe';
import Contact from './Pages/Contact';
import LabExplorer from './Components/LabExplorer/LabExplorer';
import { lab } from './Data/lab';

const click = element => act(() => userEvent.click(element));
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');

// jsdom has no matchMedia, so tests say what the device prefers.
const setDevice = dark => {
  window.matchMedia = jest.fn(query => ({ matches: dark === query.includes('dark'), media: query, addEventListener: jest.fn(), removeEventListener: jest.fn() }));
};
afterEach(() => {
  localStorage.clear();
  delete window.matchMedia;
  document.documentElement.removeAttribute('data-theme');
});

test('introduces Nathan as a student looking for a first IT job', () => {
  render(<Home />);
  expect(screen.getByRole('heading', { level: 1, name: /IT systems, networking & software/i })).toBeInTheDocument();
  expect(screen.getByText(/fourth-year Computer Science student/i)).toBeInTheDocument();
  expect(screen.getByText(/first job in IT/i)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /home lab/i })).toHaveAttribute('href', '#home-lab');
  expect(document.querySelector('h1 em')).toHaveTextContent('IT systems');
  // The top of the page has the drawing. The photo lives in the lab section.
  expect(screen.getByRole('img', { name: /rack/i }).tagName).toBe('svg');
});

test('draws the workstation beside the rack, not in it, and links every machine to the lab section', () => {
  render(<App />);
  const places = element => [...new Set(Array.from(element.querySelectorAll('a'), link => link.getAttribute('href')))];
  const rack = screen.getByRole('img', { name: /rack from the front/i });
  const workstation = screen.getByRole('img', { name: /workstation/i });
  expect(places(rack)).toEqual(['#lab-lilred', '#lab-services-pi', '#lab-switches']);
  expect(places(workstation)).toEqual(['#lab-proxmox']);
  // One red cable joins them, plugged in at both ends.
  [rack, workstation].forEach(drawing => expect(drawing.querySelectorAll('.rk-plug.red')).toHaveLength(1));
  expect(places(screen.getByRole('list', { name: 'In the rack' }))).toEqual(places(rack));
  [...places(rack), ...places(workstation)].forEach(href => expect(document.querySelector(href)).toBeInTheDocument());
  // The shapes are clickable too, but only the names take keyboard focus.
  document.querySelectorAll('svg a').forEach(shape => expect(shape).toHaveAttribute('tabindex', '-1'));
  expect(screen.getByRole('link', { name: /^Proxmox workstation/ })).toHaveAttribute('href', '#lab-proxmox');
});

test('shows the real lab layout from the internet down to the virtual machines', () => {
  render(<LabExplorer />);
  const diagram = screen.getByRole('region', { name: 'Home lab' });
  ['Fibre', 'Router', '10Gb uplink', 'Lab switches', 'LilRed', 'Always-on services', 'Proxmox workstation', '2.5Gb'].forEach(text =>
    expect(within(diagram).getByText(text)).toBeInTheDocument());
  // The gigabit switch also powers the Pis. The workstation is its own tower, wired to the rack.
  expect(within(diagram).getAllByText('Gigabit PoE')).toHaveLength(2);
  const rack = within(diagram).getByRole('group', { name: '10-inch rack' });
  ['Lab switches', 'LilRed', 'Always-on services'].forEach(name => expect(within(rack).getByText(name)).toBeInTheDocument());
  expect(within(rack).queryByText('Proxmox workstation')).not.toBeInTheDocument();
  // Its cable starts in the rack. The name sits right above the workstation, like every other link's.
  expect(within(rack).getByText('2.5Gb')).toBeInTheDocument();
  // The prompt sits right above the buttons, in both cards that have them.
  expect(within(diagram).getAllByText('Pick a service to see what it does.')).toHaveLength(2);
  ['WireGuard', 'Pi-hole', 'Nginx', 'Jellyfin', 'AI server', 'Immich', 'Forge', 'Gaming'].forEach(name =>
    expect(within(diagram).getByRole('button', { name })).toBeInTheDocument());
  expect(within(diagram).getByText('and 10 more')).toBeInTheDocument();
  expect(diagram.textContent).not.toMatch(/pearl|school|192\.168\.|uptime/i);
  expect(screen.getByRole('img', { name: 'My main home lab rack' })).toHaveAttribute('height', '1394');
});

test('explains a service when it is selected and returns to the host note when deselected', () => {
  render(<LabExplorer />);
  const ai = screen.getByRole('button', { name: 'AI server' });
  const aiNote = screen.getByText(/llama\.cpp runs AI models locally/);
  const hostNote = screen.getByText(/runs Proxmox on bare metal/);
  // Every note is on the page from the start, so a card is always as tall as its longest one and nothing jumps.
  expect(aiNote).not.toBeVisible();
  expect(hostNote).toBeVisible();
  click(ai);
  expect(ai).toHaveAttribute('aria-pressed', 'true');
  expect(aiNote).toBeVisible();
  expect(hostNote).not.toBeVisible();
  click(screen.getByRole('button', { name: 'WireGuard' }));
  expect(ai).toHaveAttribute('aria-pressed', 'false');
  expect(aiNote).not.toBeVisible();
  expect(hostNote).toBeVisible();
  expect(screen.getByText(/away from home/i)).toBeVisible();
  click(screen.getByRole('button', { name: 'Nginx' }));
  expect(screen.getByText(/by name instead of by port number/i)).toBeVisible();
  click(screen.getByRole('button', { name: 'Nginx' }));
  expect(screen.getByText(/anything that has to stay up all day/i)).toBeVisible();
  expect(screen.getAllByRole('button').filter(b => b.getAttribute('aria-pressed') === 'true')).toHaveLength(0);
});

test('keeps the lab data consistent so it stays easy to edit', () => {
  const ids = [...lab.path.map(n => n.id), ...lab.hosts.flatMap(h => [h.id, ...(h.services || []).map(s => s.id)])];
  expect(new Set(ids).size).toBe(ids.length);
  lab.hosts.forEach(host => {
    expect(host.name && host.tag && host.link && host.note).toBeTruthy();
    (host.services || []).forEach(service => expect(service.name && service.note).toBeTruthy());
    if (host.total) expect(host.total).toBeGreaterThanOrEqual(host.services.length);
  });
});

test('features Forge, lists the nine other projects and filters them', () => {
  render(<Projects />);
  const pick = name => click(screen.getByRole('button', { name, exact: true }));
  expect(screen.getAllByRole('article')).toHaveLength(10);
  expect(screen.getAllByRole('heading', { level: 3 })[0]).toHaveTextContent('Forge');
  expect(screen.getByRole('article', { name: 'Forge' })).toHaveClass('featured');
  expect(document.querySelectorAll('.featured')).toHaveLength(1);
  pick('Software');
  expect(screen.getAllByRole('article')).toHaveLength(7);
  expect(screen.getByRole('heading', { name: 'Forge' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Drive Aware on GitHub/i })).toHaveAttribute('href', 'https://github.com/Nathancecixx/Group5F24Backend');
  expect(screen.getByRole('link', { name: /UFC Stats Hub/ })).toHaveAttribute('href', 'https://ufc.nathanceci.com/');
  // Forge is private, so its card leads to where it runs, and says so.
  expect(within(screen.getByRole('article', { name: 'Forge' })).getByRole('link', { name: /home lab/i })).toHaveAttribute('href', '#lab-proxmox');
  pick('Games');
  expect(screen.getAllByRole('article')).toHaveLength(3);
  expect(screen.getByRole('heading', { name: 'Little Wizard' })).toBeInTheDocument();
  pick('All');
  ['Forge', 'Drive Aware', 'Open Mind', 'Secure Kicks', 'Encrypterizer', 'UFC Stats Hub', 'Elo Engineer', 'BitNByte', 'Little Wizard', 'PingPong Boxing'].forEach(name =>
    expect(screen.getByRole('heading', { name, exact: true })).toBeInTheDocument());
});

test('project pictures reserve their space and no link goes to the old hackathon site', () => {
  render(<Projects />);
  // Every card ends with a link, or with the reason there is none, so the text lines up across a row of cards.
  expect(document.querySelectorAll('.project-links')).toHaveLength(10);
  document.querySelectorAll('.project-links').forEach(links => expect(links).toHaveTextContent(/\w/));
  expect(within(screen.getByRole('article', { name: 'PingPong Boxing' })).getByText('Needs a VR headset')).toBeInTheDocument();
  screen.getAllByRole('img').forEach(img => {
    expect(img).toHaveAttribute('alt');
    expect(Number(img.getAttribute('width'))).toBeGreaterThan(0);
    expect(Number(img.getAttribute('height'))).toBeGreaterThan(0);
  });
  // conhacks.ca no longer exists.
  expect(document.querySelector('a[href*="conhacks.ca"]')).not.toBeInTheDocument();
});

test('whole page: navigation, contact links and plain wording', () => {
  render(<App />);
  const nav = screen.getByRole('navigation', { name: 'Main navigation' });
  within(nav).getAllByRole('link').forEach(link =>
    expect(document.querySelector(link.getAttribute('href'))).toBeInTheDocument());
  expect(screen.getByRole('link', { name: 'nceci6042@conestogac.on.ca' })).toHaveAttribute('href', 'mailto:nceci6042@conestogac.on.ca');
  expect(document.querySelector('a[href^="tel:"]')).not.toBeInTheDocument();
  expect(document.body.textContent).not.toMatch(/993/);
  expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/nathan-ceci/');
  expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  expect(document.body.textContent).not.toMatch(/mindful of the person|practical curiosity|field note|a lot to learn from/i);
  expect(document.body.textContent).not.toMatch(/help from LilRed|helped build|built this site|keep it running/i);
  expect(screen.getByText(/personal assistant\. I message it/i)).toBeInTheDocument();
  // Real apostrophes, not typewriter ones.
  expect(document.body.textContent).not.toMatch(/\w'\w/);
  const ids = Array.from(document.querySelectorAll('[id]'), el => el.id);
  expect(new Set(ids).size).toBe(ids.length);
});

test('the facts lead with the degree and the job titles, and end with work', () => {
  render(<AboutMe />);
  expect(screen.getAllByRole('heading', { level: 3 }).map(heading => heading.textContent)).toEqual(['Education', 'Systems and networking', 'Programming languages', 'Work']);
  expect(Array.from(document.querySelectorAll('.fact strong'), strong => strong.textContent)).toEqual(['Bachelor of Computer Science', 'Manager', 'Supervisor']);
});

test('copies the email address for people without a mail app', async () => {
  const writeText = jest.fn(() => Promise.resolve());
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
  render(<Contact />);
  await act(async () => userEvent.click(screen.getByRole('button', { name: 'Copy email address' })));
  expect(writeText).toHaveBeenCalledWith('nceci6042@conestogac.on.ca');
  expect(screen.getByRole('button')).toHaveTextContent('Copied');
  delete navigator.clipboard;
});

test('starts dark for everyone, whatever the device prefers', () => {
  setDevice(false);
  render(<App />);
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  expect(localStorage.getItem('theme')).toBeNull();
  expect(screen.getByRole('button', { name: 'Switch to light theme' })).toBeInTheDocument();
});

test('saves the light theme and forgets it when the visitor goes back to dark', () => {
  render(<App />);
  click(screen.getByRole('button', { name: 'Switch to light theme' }));
  expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  expect(localStorage.getItem('theme')).toBe('light');
  click(screen.getByRole('button', { name: 'Switch to dark theme' }));
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  expect(localStorage.getItem('theme')).toBeNull();
});

test('remembers a saved light theme on the next visit', () => {
  localStorage.setItem('theme', 'light');
  render(<App />);
  expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  expect(screen.getByRole('button', { name: 'Switch to dark theme' })).toBeInTheDocument();
});

test('the page picks the same theme before it paints', () => {
  const boot = read('../public/index.html').match(/<script>([\s\S]*?)<\/script>/)[1];
  const run = () => { new Function(boot)(); return document.documentElement.getAttribute('data-theme'); }; // eslint-disable-line no-new-func
  setDevice(false);
  expect(run()).toBe('dark');
  localStorage.setItem('theme', 'light');
  expect(run()).toBe('light');
  localStorage.setItem('theme', 'nonsense');
  expect(run()).toBe('dark');
});

test('a shared link shows a picture, and every font the page asks for is there', () => {
  const html = read('../public/index.html');
  expect(html).toContain('<meta property="og:image" content="https://nathanceci.com/share.png" />');
  expect(html).toContain('<meta property="og:url" content="https://nathanceci.com/" />');
  expect(html).toContain('<meta name="twitter:card" content="summary_large_image" />');
  const png = fs.readFileSync(path.join(__dirname, '../public/share.png'));
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
  const fonts = html.match(/fonts\/[\w-]+\.woff2/g);
  expect(fonts.length).toBeGreaterThan(0);
  fonts.forEach(font => expect(fs.existsSync(path.join(__dirname, '../public', font))).toBe(true));
});

test('the stylesheet sticks to the six text sizes and the theme colours', () => {
  const css = read('App.css').replace(/\/\*[\s\S]*?\*\//g, '');
  const sizes = css.match(/font-size:[^;}]+/g);
  expect(sizes.filter(size => !/var\(--t-[1-6]\)/.test(size))).toEqual([]);
  expect(css.match(/#[0-9a-f]{3,8}\b/gi)).toBeNull();
});
