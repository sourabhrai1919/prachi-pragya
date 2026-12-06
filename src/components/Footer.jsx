import { Clock, Facebook, Instagram, MapPin, Phone, Youtube } from 'lucide-react';
import Logo from './Logo';
import { clinicConfig, telLink, whatsappLink } from '../config/clinic';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Doctor' },
  { id: 'treatments', label: 'Treatments' },
  { id: 'clinic', label: 'Clinic' },
  { id: 'contact', label: 'Contact' },
];

const SOCIALS = [
  { key: 'instagram', label: 'Instagram', icon: Instagram },
  { key: 'facebook', label: 'Facebook', icon: Facebook },
  { key: 'youtube', label: 'YouTube', icon: Youtube },
];

export default function Footer() {
  const { doctor, clinic, contact, social } = clinicConfig;
  const year = new Date().getFullYear();
  const activeSocials = SOCIALS.filter((s) => social[s.key]);

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-brand-row">
            <Logo size={40} />
            <div>
              <p className="footer-name">{doctor.name}</p>
              <p className="footer-quals">{doctor.qualifications}</p>
            </div>
          </div>
          <p className="footer-blurb">
            Specialist orthodontic care at {clinic.name}, {clinic.area}.
          </p>
          {activeSocials.length > 0 && (
            <div className="footer-socials">
              {activeSocials.map((s) => (
                <a
                  key={s.key}
                  href={social[s.key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                >
                  <s.icon size={18} />
                </a>
              ))}
            </div>
          )}
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`}>{link.label}</a>
              </li>
            ))}
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                Book Appointment
              </a>
            </li>
          </ul>
        </nav>

        <div className="footer-contact">
          <h4 className="footer-heading">Contact</h4>
          <p className="footer-contact-item">
            <MapPin size={16} aria-hidden="true" /> {clinic.address}
          </p>
          <p className="footer-contact-item">
            <Phone size={16} aria-hidden="true" />
            <a href={telLink}>{contact.phoneDisplay}</a>
          </p>
          <p className="footer-contact-item">
            <Clock size={16} aria-hidden="true" /> {clinic.timings}
          </p>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          © {year} {doctor.name} · {clinic.name}. All rights reserved.
        </p>
        <p className="footer-reg">
          {doctor.registration.council} · Reg. No. {doctor.registration.number}
        </p>
      </div>
    </footer>
  );
}
