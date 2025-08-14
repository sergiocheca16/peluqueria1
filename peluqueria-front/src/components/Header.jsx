import { Link } from "react-router-dom";

export default function Header() {
  return (
    <div>
      {/* Barra superior con redes sociales y links */}
      <div className="top-bar">
        <div className="social-icons">
          <a href="https://tiktok.com" target="_blank" rel="noreferrer">
            <i class="fa-brands fa-tiktok"></i>
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer">
            <i className="fab fa-twitter"></i>
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            <i className="fab fa-instagram"></i>
          </a>
        </div>
        <nav className="top-nav">
          <Link to="/">Inicio</Link>
          <Link to="/login">Login</Link>
        </nav>
      </div>

      {/* Header principal */}
      <header className="main-header">
        <a href="/">
          <img src="/public/logo.png" alt="logoimg" className="logo"></img>
        </a>
      </header>
    </div>
  );
}



