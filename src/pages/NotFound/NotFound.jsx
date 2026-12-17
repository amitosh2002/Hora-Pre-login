import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="page-container">
      <section className="hero-clean">
        <div className="hero-clean__content">
          <div className="hero-clean__text-area" style={{ gridColumn: '1 / -1', margin: '0 auto', textAlign: 'center', alignItems: 'center', maxWidth: '640px' }}>
            <div className="hero-eyebrow" style={{ marginBottom: '20px' }}>Error 404</div>
            <h1 className="hero-clean__title">We couldn't find that page.</h1>
            <p className="hero-clean__subtitle" style={{ maxWidth: '100%' }}>
              The link may be broken or the page may have moved. Head back home to keep exploring Hora.
            </p>
            <Link to="/" className="btn-theme btn-theme--primary">
              Back to home <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
