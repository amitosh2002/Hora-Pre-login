import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import useSeo from '../../seo/useSeo';
import { ROUTE_SEO, NOT_FOUND_SEO } from '../../seo/seo';

export default function Layout() {
  const { pathname, hash } = useLocation();
  const clean = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
  const seo = ROUTE_SEO[clean] ?? NOT_FOUND_SEO;
  useSeo({ ...seo, path: ROUTE_SEO[clean] ? clean : pathname });

  // Every page starts at the top (unless it deep-links to an anchor)
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="app-shell">
      {/* Soft mint / peach / blue shapes from the design — shared by every page */}
      <div className="app-shell__blobs" aria-hidden="true">
        <span className="app-shell__blob app-shell__blob--mint" />
        <span className="app-shell__blob app-shell__blob--peach" />
        <span className="app-shell__blob app-shell__blob--teal" />
        <span className="app-shell__blob app-shell__blob--blue" />
        <span className="app-shell__blob app-shell__blob--green" />
      </div>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
