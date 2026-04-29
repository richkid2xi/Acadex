import React, { useState, useEffect } from 'react';

const Navbar = ({ theme, onThemeToggle }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) setMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="acadex-nav-logo">
          Acade<span>x</span>
        </div>

        {/* Desktop nav links */}
        <div className="nav-links">
          <a href="#features" className="nav-link" onClick={e => handleNavClick(e, 'features')}>Features</a>
          <a href="#how-it-works" className="nav-link" onClick={e => handleNavClick(e, 'how-it-works')}>How It Works</a>
          <a href="#contact" className="nav-link" onClick={e => handleNavClick(e, 'contact')}>Contact</a>
        </div>

        <div className="nav-actions">
          <button className="theme-toggle" onClick={onThemeToggle} title="Toggle theme">
            <span className="material-icons-round">
              {theme === 'dark' ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
          <button className="btn-signin">Sign In</button>

          {/* Hamburger for mobile */}
          <button
            className={`hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <a href="#features" className="mobile-nav-link" onClick={e => handleNavClick(e, 'features')}>Features</a>
        <a href="#how-it-works" className="mobile-nav-link" onClick={e => handleNavClick(e, 'how-it-works')}>How It Works</a>
        <a href="#contact" className="mobile-nav-link" onClick={e => handleNavClick(e, 'contact')}>Contact</a>
        <button className="btn-signin mobile-signin">Sign In</button>
      </div>

      {/* Overlay */}
      {menuOpen && <div className="mobile-overlay" onClick={() => setMenuOpen(false)} />}
    </>
  );
};

export default Navbar;
