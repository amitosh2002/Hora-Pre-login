import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import './Navbar.scss';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection('');
      return;
    }

    const sectionIds = ['how', 'features', 'dora', 'faq'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const handleAnchor = (e, hash) => {
    e.preventDefault();
    setOpen(false);
    if (location.pathname !== '/') {
      navigate('/' + hash);
      setTimeout(() => {
        const el = document.getElementById(hash.replace('#', ''));
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(hash.replace('#', ''));
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="navw">
      <nav aria-label="Main" className="revamp-nav">
        <Link className="logo" to="/" onClick={() => setOpen(false)}>
          <img
            src="https://res.cloudinary.com/dwo8ge51h/image/upload/v1785561812/Hora-logo-template_icl86k.png"
            alt="Hora Logo"
            style={{ width: '24px', height: '24px', borderRadius: '6px', objectFit: 'contain', display: 'block' }}
          />
          Hora
        </Link>

        <a
          className={`l ${location.pathname === '/' && activeSection === 'how' ? 'l--active' : ''}`}
          href="#how"
          onClick={(e) => handleAnchor(e, '#how')}
        >
          How it works
        </a>
        <a
          className={`l ${location.pathname === '/' && activeSection === 'features' ? 'l--active' : ''}`}
          href="#features"
          onClick={(e) => handleAnchor(e, '#features')}
        >
          Features
        </a>
        <a
          className={`l ${location.pathname === '/' && activeSection === 'dora' ? 'l--active' : ''}`}
          href="#dora"
          onClick={(e) => handleAnchor(e, '#dora')}
        >
          DORA metrics
        </a>
        <Link
          className={`l ${location.pathname === '/friday' ? 'l--active' : ''}`}
          to="/friday"
          onClick={() => setOpen(false)}
        >
          Friday AI
        </Link>
        <a
          className={`l ${location.pathname === '/' && activeSection === 'faq' ? 'l--active' : ''}`}
          href="#faq"
          onClick={(e) => handleAnchor(e, '#faq')}
        >
          FAQ
        </a>

        <a className="btn w nav-cta" href="https://app.hora.team" onClick={() => setOpen(false)}>
          Get started
        </a>

        <button
          type="button"
          className="nav-mobile-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {open && (
        <div className="nav-mobile-menu">
          <a href="#how" onClick={(e) => handleAnchor(e, '#how')}>How it works</a>
          <a href="#features" onClick={(e) => handleAnchor(e, '#features')}>Features</a>
          <a href="#dora" onClick={(e) => handleAnchor(e, '#dora')}>DORA metrics</a>
          <Link to="/friday" onClick={() => setOpen(false)}>Friday AI</Link>
          <a href="#faq" onClick={(e) => handleAnchor(e, '#faq')}>FAQ</a>
          <a className="btn w" href="https://app.hora.team" onClick={() => setOpen(false)}>
            Get started
          </a>
        </div>
      )}
    </div>
  );
}
