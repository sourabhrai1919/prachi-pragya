import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { clinicConfig, whatsappLink } from '../config/clinic';

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Doctor' },
  { id: 'treatments', label: 'Treatments' },
  { id: 'clinic', label: 'Clinic' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -60% 0px' }
    );
    LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#home" className="brand" onClick={() => setOpen(false)}>
          <img className="brand-avatar" src="/images/doctor-prachi.jpg" alt="" />
          <span className="brand-text">
            <span className="brand-name">{clinicConfig.doctor.name}</span>
            <span className="brand-sub">{clinicConfig.doctor.qualifications}</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`nav-link${active === link.id ? ' is-active' : ''}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            className="btn btn-primary nav-book"
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
          >
            Book Appointment
          </a>
          <a
            className="nav-icon-cta"
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Book appointment on WhatsApp"
          >
            <MessageCircle size={20} />
          </a>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="nav-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <>
          <div className="nav-backdrop" onClick={() => setOpen(false)} aria-hidden="true" />
          <nav id="nav-menu" className="nav-menu" aria-label="Mobile navigation">
            {LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`nav-menu-link${active === link.id ? ' is-active' : ''}`}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              className="btn btn-primary nav-menu-cta"
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
            >
              <MessageCircle size={18} /> Book Appointment
            </a>
          </nav>
        </>
      )}
    </header>
  );
}
