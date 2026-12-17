import React from 'react';
import { Link } from 'react-router-dom';
import teamSvg from '../../assets/illustrations/undraw_meet-the-team_fau8.svg';
import IndiaFlag from './IndiaFlag';
import './Footer.scss';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="app-footer">
      <div className="wrap app-footer__wrap">
        <div className="app-footer__left">
          <span>&copy; {year} Hora, a product of MSArena</span>
        </div>
        <div className="app-footer__right">
          <Link to="/#how">How it works</Link>
          <span className="dot">&middot;</span>
          <Link to="/#features">Features</Link>
          <span className="dot">&middot;</span>
          <Link to="/friday">Friday AI</Link>
          <span className="dot">&middot;</span>
          <Link to="/#faq">FAQ</Link>
          <span className="dot">&middot;</span>
          <Link to="/about">About</Link>
          <span className="dot">&middot;</span>
          <Link to="/terms-and-policy#privacy">Privacy Policy</Link>
        </div>
      </div>
      <div className="wrap app-footer__badge-row">
        <a
          href="https://www.producthunt.com/products/hora?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-hora"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            alt="Hora - Agile PM for Devs | Product Hunt"
            width="250"
            height="54"
            src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1323303&theme=neutral&t=1795111233107"
          />
        </a>
      </div>
    </footer>
  );
}
