import { Clock, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { clinicConfig, telLink, whatsappLink } from '../config/clinic';

export default function Contact() {
  const { clinic, contact } = clinicConfig;

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="section-head section-head--center">
          <p className="eyebrow">Visit Us</p>
          <h2 className="section-title">Contact &amp; Location</h2>
          <p className="section-sub">We would be happy to see you at the clinic.</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <h3 className="contact-clinic-name">{clinic.name}</h3>
            <ul className="contact-list">
              <li className="contact-row">
                <span className="contact-row-icon" aria-hidden="true">
                  <MapPin size={20} strokeWidth={1.75} />
                </span>
                <div>
                  <p className="contact-label">Address</p>
                  <p className="contact-value">{clinic.address}</p>
                </div>
              </li>
              <li className="contact-row">
                <span className="contact-row-icon" aria-hidden="true">
                  <Phone size={20} strokeWidth={1.75} />
                </span>
                <div>
                  <p className="contact-label">Phone</p>
                  <p className="contact-value">
                    <a href={telLink}>{contact.phoneDisplay}</a>
                  </p>
                </div>
              </li>
              <li className="contact-row">
                <span className="contact-row-icon" aria-hidden="true">
                  <Clock size={20} strokeWidth={1.75} />
                </span>
                <div>
                  <p className="contact-label">Consultation Timings</p>
                  <p className="contact-value">{clinic.timings}</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="contact-actions">
            <h3 className="contact-actions-title">Book a Visit</h3>
            <p className="contact-actions-sub">
              Message on WhatsApp or call directly to check availability and plan your
              visit.
            </p>
            <a
              className="btn btn-whatsapp btn-lg btn-block"
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={19} aria-hidden="true" />
              Book on WhatsApp
            </a>
            <a className="btn btn-outline btn-lg btn-block" href={telLink}>
              <Phone size={19} aria-hidden="true" />
              {contact.phoneDisplay}
            </a>
            {contact.googleMapsUrl && (
              <a
                className="btn btn-outline btn-lg btn-block"
                href={contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Navigation size={19} aria-hidden="true" />
                View on Google Maps
              </a>
            )}
            <p className="contact-note">
              For appointment availability, please call or message before your visit.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
