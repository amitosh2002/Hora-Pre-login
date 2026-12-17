import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import './Navbar.scss';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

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
          <span className="mark"><i /></span>
          Hora
        </Link>

        <a className="l" href="#how" onClick={(e) => handleAnchor(e, '#how')}>How it works</a>
        <a className="l" href="#features" onClick={(e) => handleAnchor(e, '#features')}>Features</a>
        <a className="l" href="#dora" onClick={(e) => handleAnchor(e, '#dora')}>DORA metrics</a>
        <Link
          className={`l ${location.pathname === '/friday' ? 'l--active' : ''}`}
          to="/friday"
          onClick={() => setOpen(false)}
        >
          Friday AI
        </Link>
        <a className="l" href="#faq" onClick={(e) => handleAnchor(e, '#faq')}>FAQ</a>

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
