import { BadgeCheck, User } from 'lucide-react';
import SmartImage from './SmartImage';
import { clinicConfig } from '../config/clinic';

export default function About() {
  const { doctor, clinic, images } = clinicConfig;

  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">About</p>
          <h2 className="section-title">Meet Your Orthodontist</h2>
          <p className="section-sub">
            Qualified, registered and focused on personalised orthodontic care.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-photo">
            <SmartImage
              className="about-photo-frame"
              src={images.doctorAbout}
              alt={`${doctor.name}, ${doctor.qualifications}`}
              label="Doctor's photograph"
              icon={User}
            />
          </div>

          <div className="about-content">
            <p className="about-lead">
              {doctor.name} is an orthodontist practising in Patna, Bihar, with{' '}
              {doctor.experienceOverall.toLowerCase()} of overall experience in dentistry,
              including {doctor.experienceSpecialist.toLowerCase()} as a specialist
              orthodontist.
            </p>
            <p>
              She completed her BDS from {doctor.education[0].place} in{' '}
              {doctor.education[0].year}, and her MDS in Orthodontics from{' '}
              {doctor.education[1].place} in {doctor.education[1].year}. She is registered
              with the {doctor.registration.council} (Registration No.{' '}
              {doctor.registration.number}, {doctor.registration.year}).
            </p>
            <p>
              She consults at {clinic.name}, {clinic.area}, where patients are seen{' '}
              {clinic.timings.toLowerCase()}.
            </p>

            <h3 className="about-subheading">Education &amp; Training</h3>
            <div className="about-timeline">
              {doctor.education.map((item) => (
                <div className="timeline-item" key={item.degree}>
                  <p className="timeline-degree">
                    {item.degree} <span className="timeline-year">{item.year}</span>
                  </p>
                  <p className="timeline-place">{item.place}</p>
                </div>
              ))}
            </div>

            <div className="about-credentials">
              <div className="credential-card">
                <span className="credential-icon" aria-hidden="true">
                  <BadgeCheck size={22} strokeWidth={1.75} />
                </span>
                <div>
                  <p className="credential-title">Registered Dental Professional</p>
                  <p className="credential-detail">
                    {doctor.registration.council} · Reg. No. {doctor.registration.number} ·{' '}
                    {doctor.registration.year}
                  </p>
                </div>
              </div>
              <div className="about-chips">
                <span className="chip">{doctor.experienceOverall} · Overall Experience</span>
                <span className="chip">
                  {doctor.experienceSpecialist} · Specialist Experience
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
