import { useState } from 'react';
import Arrow from '../Components/Arrow/Arrow';

const EMAIL = 'nceci6042@conestogac.on.ca';
const Envelope = () => <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M1.500 3.500h13v9h-13zM1.500 4 8 9l6.500-5" /></svg>;
const Copy = () => <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M5.5 5.5h8v8h-8zM10.5 5.5v-3h-8v8h3" /></svg>;

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = () => navigator.clipboard.writeText(EMAIL).then(() => setCopied(true), () => {});

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="shell">
        <div>
          <h2 id="contact-title">Get in touch</h2>
          <p>I’m looking for my first IT role in or around Guelph. Email is the best way to reach me.</p>
        </div>
        <div className="contact-links">
          <a className="email-link" href={`mailto:${EMAIL}`}><Envelope /> {EMAIL}</a>
          {navigator.clipboard && <button type="button" onClick={copy} aria-live="polite">{copied ? 'Copied' : <><Copy /> Copy email address</>}</button>}
          <a href="https://github.com/Nathancecixx" target="_blank" rel="noopener noreferrer">GitHub <Arrow to="out" /></a>
          <a href="https://www.linkedin.com/in/nathan-ceci/" target="_blank" rel="noopener noreferrer">LinkedIn <Arrow to="out" /></a>
        </div>
      </div>
    </section>
  );
}
