import { Outlet, Link, useLocation } from 'react-router-dom';
import { Building2, TrendingUp, User, LayoutDashboard, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Layout() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/', icon: <Building2 size={20} /> },
    { name: 'Portfolio', path: '/portfolio', icon: <TrendingUp size={20} /> },
    { name: 'Accounts', path: '/accounts', icon: <User size={20} /> },
  ];

  return (
    <>
      <header className="glass-panel" style={{ borderRadius: 0, borderTop: 0, borderLeft: 0, borderRight: 0, position: 'sticky', top: 0, zIndex: 50 }}>
        <div className="container flex items-center justify-between" style={{ height: '70px' }}>
          <Link to="/" className="flex items-center gap-3">
            <img src="/logo.png" alt="Apex Logo" style={{ width: '40px', height: '40px', objectFit: 'contain', borderRadius: '4px', filter: 'drop-shadow(0px 2px 4px rgba(0,0,0,0.5))' }} />
            <span style={{ fontSize: '1.4rem', fontWeight: 700, letterSpacing: '-0.5px' }}>
              <span style={{ color: 'var(--primary)', textShadow: '0 1px 3px rgba(0,0,0,0.8)' }}>Apex Build </span>
              <span style={{ color: 'var(--accent)', textShadow: '0 1px 3px rgba(0,0,0,0.8)' }}>& Invest</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="flex items-center gap-6" style={{ display: 'none' }} id="desktop-nav">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem',
                  color: location.pathname === link.path ? 'var(--primary)' : 'var(--text-main)'
                }}
              >
                {link.icon}
                <span style={{ fontWeight: 500 }}>{link.name}</span>
              </Link>
            ))}
          </nav>

          <button 
            className="btn-outline" 
            style={{ display: 'block' }} 
            id="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="glass-panel" style={{ padding: '1rem', borderRadius: 0, position: 'absolute', width: '100%' }}>
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link 
                  key={link.path} 
                  to={link.path}
                  style={{ 
                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                    color: location.pathname === link.path ? 'var(--primary)' : 'var(--text-main)'
                  }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.icon}
                  <span style={{ fontWeight: 500 }}>{link.name}</span>
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      <style dangerouslySetInnerHTML={{__html: `
        @media (min-width: 768px) {
          #desktop-nav { display: flex !important; }
          #mobile-menu-btn { display: none !important; }
        }
      `}} />

      <main style={{ flex: 1 }}>
        <Outlet />
      </main>

      <footer className="glass-panel" style={{ borderRadius: 0, borderBottom: 0, borderLeft: 0, borderRight: 0, marginTop: '4rem' }}>
        <div className="container py-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="Apex Logo" style={{ width: '28px', height: '28px', objectFit: 'contain', borderRadius: '2px' }} />
            <span style={{ fontWeight: 700 }}>
              <span style={{ color: 'var(--primary)' }}>Apex Build </span>
              <span style={{ color: 'var(--accent)' }}>& Invest</span>
            </span>
          </div>
          <div className="text-muted text-sm text-center md:text-right">
            <p>123 Horizon Avenue, Suite 400</p>
            <p>contact@apexbuild.com | +1 (555) 123-4567</p>
            <p style={{ marginTop: '1rem' }}>© 2026 Apex Build & Invest. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
