import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Logo from "./Logo.jsx";
import { NAV, SITE } from "../site.js";

export function Nav() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Link to="/" className="nav-logo" aria-label="CCTV Poa home"><Logo /></Link>
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr">Menu</span>
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            {open ? <path d="M5 5 19 19M19 5 5 19" /> : <path d="M3 7h18M3 12h18M3 17h18" />}
          </svg>
        </button>
        <nav id="menu" className={"nav-menu" + (open ? " open" : "")}>
          {NAV.map(([to, label]) => (
            <NavLink key={to} to={to} className="nav-link">{label}</NavLink>
          ))}
          <Link to="/quote" className="btn btn-amber nav-cta">Get a quote</Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div className="foot-brand">
          <Logo light />
          <p>A product of {SITE.company}. We also design and install solar systems.</p>
        </div>
        <div>
          <h3>Pages</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/solutions">Solutions</Link></li>
            <li><Link to="/how-it-works">How it works</Link></li>
            <li><Link to="/quote">Get a quote</Link></li>
            <li><Link to="/about">About and contact</Link></li>
          </ul>
        </div>
        <div>
          <h3>Talk to us</h3>
          <ul>
            {SITE.phone && <li><a href={`tel:${SITE.phone}`}>{SITE.phone}</a></li>}
            {SITE.whatsapp && <li><a href={`https://wa.me/${SITE.whatsapp}`}>WhatsApp</a></li>}
            {SITE.email && <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>}
            {SITE.location && <li>{SITE.location}</li>}
            <li><Link to="/about#contact">Send a message</Link></li>
          </ul>
        </div>
      </div>
      <div className="wrap foot-base">© {new Date().getFullYear()} {SITE.company}</div>
    </footer>
  );
}

export function WhatsAppButton() {
  if (!SITE.whatsapp) return null;
  return (
    <a className="wa" href={`https://wa.me/${SITE.whatsapp}`} aria-label="Chat on WhatsApp">
      <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
        <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.100l-.8 1c-.1.200-.3.200-.5.100a6.700 6.700 0 0 1-3.300-2.900c-.2-.4.200-.4.700-1.300.1-.2 0-.3 0-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.300 3 3 0 0 0-.9 2.200 5.200 5.200 0 0 0 1.100 2.800 11.900 11.900 0 0 0 4.600 4c1.700.7 2.400.8 3.200.700a2.700 2.700 0 0 0 1.800-1.300c.2-.5.200-.9.100-1Z" />
      </svg>
    </a>
  );
}
