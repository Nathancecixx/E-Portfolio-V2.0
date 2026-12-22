import Arrow from '../Components/Arrow/Arrow';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <a className="wordmark" href="#home">Nathan Ceci<span aria-hidden="true">.</span></a>
        <p className="label">Built with React.</p>
        <a className="to-top" href="#home">Back to top <Arrow to="up" /></a>
      </div>
    </footer>
  );
}
