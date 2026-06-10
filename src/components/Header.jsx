export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap">
        <a className="logo" href="#">Roqan</a>
        <nav className="nav">
          <div className="nav-links">
            <a href="#how">How it works</a>
            <a href="#proof">Results</a>
            <a href="#clinics">For clinics</a>
          </div>
          <a className="btn btn-primary" href="#cta">Book a walkthrough</a>
        </nav>
      </div>
    </header>
  );
}
