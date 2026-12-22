// One arrow for every link, turned to point the right way. The site font only includes the up and down ones.
// The turn happens inside the drawing, so a diagonal arrow takes no more room than a straight one.
const TURN = { right: 0, down: 90, up: -90, out: -45 };

export default function Arrow({ to }) {
  return <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true"><path transform={`rotate(${TURN[to]} 8 8)`} d="M2 8h11.5M9 3.5 13.5 8 9 12.5" /></svg>;
}
