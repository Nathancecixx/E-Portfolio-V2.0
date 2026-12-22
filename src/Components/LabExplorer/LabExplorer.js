import { useState } from 'react';
import { lab } from '../../Data/lab';
import rack from '../../Resources/Images/rack.jpg';
import rackSquare from '../../Resources/Images/rack-square.jpg';

const Stop = ({ id, name, detail }) => <div className="lab-stop" id={`lab-${id}`}><strong>{name}</strong><span>{detail}</span></div>;
const Wire = ({ kind, children }) => <p className={`lab-link ${kind}`}><span>{children}</span></p>;

function Host({ host, selected, onSelect }) {
  const services = host.services || [];
  const more = host.total ? host.total - services.length : 0;
  const picked = services.some(service => service.id === selected);
  // Every note stays in the card, stacked in one spot with only the current one showing.
  // The card is always as tall as its longest note, so picking a service never moves the page.
  const notes = [{ ...host, show: !picked }, ...services.map(({ id, name, runs, note }) => ({ id, note, heading: `${name}: ${runs}`, show: id === selected }))];

  return (
    <article className={host.inRack ? 'lab-host' : 'lab-host outside'} id={`lab-${host.id}`} aria-labelledby={`lab-${host.id}-name`}>
      <div>
        <h3 id={`lab-${host.id}-name`}>{host.name}</h3>
        <p className="label">{host.tag}</p>
        {services.length > 0 && (
          <>
            <p className="lab-hint">Pick a service to see what it does.</p>
            <ul className="lab-services">
              {services.map(service => (
                <li key={service.id}>
                  <button type="button" aria-pressed={selected === service.id} onClick={() => onSelect(service.id)}>
                    {service.name}
                  </button>
                </li>
              ))}
              {more > 0 && <li className="label">and {more} more</li>}
            </ul>
          </>
        )}
      </div>

      <div className={services.length ? 'lab-notes panel' : 'lab-notes'} aria-live="polite">
        {notes.map(({ id, heading, note, show }) => (
          <div key={id} style={{ visibility: show ? 'visible' : 'hidden' }}>
            {heading && <p className="label">{heading}</p>}
            <p>{note}</p>
          </div>
        ))}
      </div>
    </article>
  );
}

export default function LabExplorer() {
  const [selected, setSelected] = useState(null);
  const toggle = id => setSelected(current => (current === id ? null : id));
  const [isp, router, switches] = lab.path;
  const inRack = lab.hosts.filter(host => host.inRack), outside = lab.hosts.find(host => !host.inRack);
  // Picking a service also lights the route to it, from the internet down to its machine.
  const target = lab.hosts.find(host => (host.services || []).some(service => service.id === selected));
  const route = !target ? '' : target.inRack ? ' routed' : ' routed leaves-rack';
  const card = host => <Host host={host} selected={selected} onSelect={toggle} />;

  return (
    <section className="lab-section" id="home-lab" aria-labelledby="lab-title">
      <div className="shell">
        <div className="section-head">
          <h2 id="lab-title">Home lab</h2>
          <p>A small rack of switches and Raspberry Pis, with my Proxmox workstation wired in beside it.</p>
        </div>

        <div className={`lab${route}`}>
          <figure className="rack-photo">
            <picture>
              <source media="(max-width: 79.99rem)" srcSet={rackSquare} width="845" height="855" />
              <img src={rack} alt="My main home lab rack" width="845" height="1394" loading="lazy" />
            </picture>
            <figcaption className="label">My main home lab rack.</figcaption>
          </figure>

          <div className="lab-path">
            <Stop {...isp} /><Wire kind="fibre">{isp.link}</Wire><Stop {...router} /><Wire kind="uplink">{router.link}</Wire>
          </div>

          <div className="lab-rack" role="group" aria-label="10-inch rack">
            <p className="label rack-name">10-inch rack</p>
            <Stop {...switches} />
            <div className="lab-pis">
              {inRack.map((host, i) => (
                <div className={`lab-branch${i < inRack.indexOf(target) ? ' passed' : ''}${host === target ? ' on-route' : ''}`} key={host.id}>
                  <Wire kind="poe">{host.link}</Wire>
                  {card(host)}
                </div>
              ))}
              {/* The workstation's cable passes the Pis on its way out of the rack. */}
              <Wire kind="to-tower">{outside.link}</Wire>
            </div>
          </div>

          {card(outside)}
          <p className="label">Simplified layout, not live data. Last updated {lab.updated}.</p>
        </div>
      </div>
    </section>
  );
}
