import {
  Award,
  CalendarCheck,
  GraduationCap,
  MapPin,
  Phone,
  ShieldCheck,
  User,
} from 'lucide-react';
import SmartImage from './SmartImage';
import { clinicConfig, telLink, whatsappLink } from '../config/clinic';

export default function Hero() {
  const { doctor, clinic, contact, images } = clinicConfig;

  const stats = [
    { icon: Award, value: doctor.experienceOverall, label: 'of Experience' },
    { icon: GraduationCap, value: 'PhD', label: 'in Orthodontics' },
    { icon: ShieldCheck, value: 'Registered', label: 'Dental Professional' },
  ];

  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <h1 className="hero-title">{doctor.name}</h1>
          <p className="hero-quals">{doctor.qualifications}</p>
          <p className="hero-tagline">Specialist Orthodontic Care in Patna</p>
          <div className="hero-buttons">
            <a
              className="btn btn-primary btn-lg"
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <CalendarCheck size={19} aria-hidden="true" />
              Book an Appointment
            </a>
            <a className="btn btn-outline btn-lg" href={telLink}>
              <Phone size={19} aria-hidden="true" />
              Call Now · {contact.phoneDisplay}
            </a>
          </div>
          <div className="hero-location-row">
            <p className="hero-eyebrow">
              <MapPin size={14} aria-hidden="true" />
              {clinic.area}
            </p>
            <a
              className="hero-maps-link"
              href="https://maps.app.goo.gl/rcd7Hq9FZwSzHRYD8"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Kankarbagh, Patna in Google Maps"
            >
              <MapPin size={15} aria-hidden="true" />
              <span>Google Maps</span>
            </a>
          </div>
          <p className="hero-timing">
            Consultations: {clinic.timings}
          </p>
        </div>

        <div className="hero-photo">
          <div className="hero-photo-ring" aria-hidden="true" />
          <SmartImage
            className="hero-photo-frame"
            src={images.doctorHero}
            alt={`${doctor.name} — ${doctor.qualifications}, ${clinic.area}`}
            label="Doctor's photograph"
            icon={User}
            eager
          />
        </div>

        <div className="hero-stats">
          {stats.map((stat) => (
            <div className="hero-stat" key={stat.label}>
              <span className="stat-icon" aria-hidden="true">
                <stat.icon size={18} strokeWidth={1.75} />
              </span>
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
