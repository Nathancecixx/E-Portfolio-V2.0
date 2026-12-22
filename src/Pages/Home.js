import RackElevation from '../Components/RackElevation/RackElevation';
import Arrow from '../Components/Arrow/Arrow';

export default function Home() {
  return (
    <section className="intro" id="home" aria-labelledby="intro-title">
      <div className="shell">
        <div className="intro-title">
          <p className="label">Guelph, Ontario</p>
          <h1 id="intro-title"><em>IT systems,</em><br />networking <span className="together">&amp; software.</span></h1>
        </div>
        <div className="intro-text">
          <p className="intro-lead">I'm a fourth-year Computer Science student at Conestoga College with one semester left. I built and run my own home lab, I'm the IT guy for my family, and I'm looking for my first job in IT.</p>
          <div className="actions">
            <a className="button primary" href="#home-lab">See my home lab <Arrow to="down" /></a>
            <a className="button" href="#contact">Get in touch <Arrow to="right" /></a>
          </div>
        </div>
        <RackElevation />
      </div>
    </section>
  );
}
