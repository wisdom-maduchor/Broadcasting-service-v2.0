import { Link } from 'react-router-dom';

export function Navigation() {
  return (
    <nav className="nav-main">
      <div className="nav-logo">The Broadcast Authority</div>
      <div className="nav-links">
        <Link className="nav-link nav-link-active" to="/">Home</Link>
        <Link className="nav-link nav-link-default" to="#">Services</Link>
        <Link className="nav-link nav-link-default" to="#">Contact</Link>
        <Link className="nav-link nav-link-default" to="/dashboard">Dashboard</Link>
      </div>
      <div className="nav-actions">
        <button className="nav-login-btn">Log In / Get Started</button>
        <button className="nav-cta-btn">Create Campaign</button>
      </div>
    </nav>
  );
}
