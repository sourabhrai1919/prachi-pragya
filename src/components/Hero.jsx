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
    { icon: GraduationCap, value: 'MDS', label: 'in Orthodontics' },
    { icon: ShieldCheck, value: 'Registered', label: 'Dental Professional' },
  ];

  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="hero-eyebrow">
            <MapPin size={14} aria-hidden="true" />
            {clinic.area}
          </p>
          <h1 className="hero-title">{doctor.name}</h1>
          <p className="hero-quals">{doctor.qualifications}</p>
          <p className="hero-tagline">Specialist Orthodontic Care in Patna</p>
          <p className="hero-support">
            Committed to providing personalised orthodontic care with a focus on healthy
            smiles and confident living.
          </p>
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
              Call Now
            </a>
          </div>
          <p className="hero-timing">
            Consultations: {clinic.timings} · {contact.phoneDisplay}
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
