import { Outlet, Link, useLocation } from 'react-router-dom';
import { Building2, TrendingUp, User, Menu, X, Wallet } from 'lucide-react';
import { useState } from 'react';
import { useUser } from '../contexts/UserContext';
import './Layout.css';

export default function Layout() {
  const location = useLocation();
  const { balance } = useUser();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home',      path: '/',          icon: <Building2 size={18} /> },
    { name: 'Portfolio', path: '/portfolio', icon: <TrendingUp size={18} /> },
    { name: 'Accounts',  path: '/accounts',  icon: <User size={18} /> },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <header className="layout-header">
        <div className="container layout-header-inner">

          {/* Logo */}
          <Link to="/" className="layout-logo">
            <div className="layout-logo-icon">
              <img
                src="/logo.png"
                alt="Apex Logo"
                onError={e => { e.target.style.display = 'none'; }}
              />
            </div>
            <span className="layout-logo-text">
              <span className="gold">Apex</span>
              <span className="muted"> Build </span>
              <span className="blue">&amp; Invest</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="nav-desktop">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
              >
                {link.icon}
                <span>{link.name}</span>
                {isActive(link.path) && <div className="nav-link-dot" />}
              </Link>
            ))}
          </nav>

          {/* Right cluster */}
          <div className="header-right">
            <div className="balance-pill">
              <Wallet size={15} color="var(--emerald)" />
              <span className="balance-pill-amount">${balance.toLocaleString()}</span>
            </div>

            <Link to="/portfolio" className="btn-primary nav-cta">
              Invest Now
            </Link>

            <button
              className="mobile-menu-btn"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="mobile-nav">
            <nav className="mobile-nav-links">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`mobile-nav-link ${isActive(link.path) ? 'active' : ''}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.icon}
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main style={{ flex: 1 }}>
        <Outlet />
      </main>

      <footer className="layout-footer">
        <div className="container footer-inner">
          <div className="footer-top">
            <div>
              <div className="footer-brand-logo">
                <div className="footer-logo-icon">
                  <img src="/logo.png" alt="Logo" onError={e => { e.target.style.display = 'none'; }} />
                </div>
                <span className="footer-brand-name">
                  <span className="text-gold">Apex</span>
                  <span className="text-blue"> &amp; Invest</span>
                </span>
              </div>
              <p className="footer-brand-desc">
                Premium real estate investment platform. Build wealth through institutional-grade property projects.
              </p>
            </div>

            <div className="footer-links-group">
              <div>
                <p className="footer-links-col-title">Platform</p>
                {['Portfolio', 'Accounts', 'Analytics'].map(t => (
                  <p key={t} className="footer-link-item">{t}</p>
                ))}
              </div>
              <div>
                <p className="footer-links-col-title">Contact</p>
                <p className="footer-link-item">123 Horizon Ave, Ste 400</p>
                <p className="footer-link-item">contact@apexbuild.com</p>
                <p className="footer-link-item">+1 (555) 123-4567</p>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="footer-copyright">© 2026 Apex Build &amp; Invest. All Rights Reserved.</p>
            <p className="footer-tagline">Regulated • Secure • Transparent</p>
          </div>
        </div>
      </footer>
    </>
  );
}
