import { useState } from 'react';
import { filters, portfolioProjects } from '../Data/portfolio';
import Arrow from '../Components/Arrow/Arrow';

const matching = filter => portfolioProjects.filter(project => filter === 'All' || project.category === filter);
const Out = ({ href, label, children }) => <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}><span className="link-text">{children}</span> <Arrow to="out" /></a>;

function Project({ project }) {
  const { id, title, context, description, tech, image, phone, small, github, website, websiteLabel = 'Visit website', inLab, note } = project;

  return (
    <article className={project.featured ? 'project featured' : 'project'} aria-labelledby={`project-${id}`}>
      <div className="project-media">
        {phone ? (
          <div className="shots">
            <picture>
              <source media="(max-width: 40rem)" srcSet={small} width="700" height="520" />
              <img src={image} alt={`${title} screenshot with sample data`} loading="lazy" width="1600" height="1468" />
            </picture>
            <img className="phone" src={phone} alt={`${title} on a phone, with sample data`} loading="lazy" width="468" height="1057" />
          </div>
        ) : <img src={image} alt={`${title} screenshot`} loading="lazy" width="1120" height="700" />}
      </div>
      <div className="project-text">
        <div className="project-title">
          <p className="label">{context}</p>
          <h3 id={`project-${id}`}>{title}</h3>
        </div>
        <div className="project-copy">
          <p>{description}</p>
          <ul className="project-tech label" aria-label={`${title} technologies`}>{tech.map(name => <li key={name}>{name}</li>)}</ul>
          <div className="project-links">
            {inLab && <a href={`#lab-${inLab}`}><span className="link-text">Runs in my home lab</span> <Arrow to="up" /></a>}
            {github && <Out href={github} label={`View ${title} on GitHub`}>GitHub</Out>}
            {website && <Out href={website} label={`${websiteLabel}: ${title}`}>{websiteLabel}</Out>}
            {note && <span className="no-link">{note}</span>}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('All');

  return (
    <section className="projects-section" id="projects" aria-labelledby="projects-title">
      <div className="shell">
        <div className="section-head">
          <h2 id="projects-title">Projects</h2>
          <p>School work, a hackathon, game jams and things I made for fun.</p>
        </div>

        <div className="project-filters" role="group" aria-label="Filter projects">
          {filters.map(name => (
            <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}>
              {name} <span aria-hidden="true">{matching(name).length}</span>
            </button>
          ))}
        </div>

        <div className="project-grid">{matching(filter).map(project => <Project key={project.id} project={project} />)}</div>
      </div>
    </section>
  );
}
