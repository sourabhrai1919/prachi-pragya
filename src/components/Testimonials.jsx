import { HeartHandshake, MessageCircle, Quote } from 'lucide-react';
import { clinicConfig, whatsappLink } from '../config/clinic';

export default function Testimonials() {
  const { testimonials } = clinicConfig;

  return (
    <section id="testimonials" className="section testimonials">
      <div className="container">
        <div className="section-head section-head--center">
          <p className="eyebrow">Patient Feedback</p>
          <h2 className="section-title">What Patients Say</h2>
        </div>

        {testimonials.length === 0 ? (
          <div className="testimonial-invite">
            <span className="invite-icon" aria-hidden="true">
              <HeartHandshake size={26} strokeWidth={1.5} />
            </span>
            <h3 className="invite-title">Your Feedback Matters</h3>
            <p className="invite-text">
              We are currently collecting feedback from our patients. If you have visited
              the clinic, we would genuinely appreciate hearing about your experience.
            </p>
            <a
              className="btn btn-outline"
              href={whatsappLink(clinicConfig.contact.feedbackMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Share Your Feedback
            </a>
          </div>
        ) : (
          <div className="testimonial-grid">
            {testimonials.map((t, i) => (
              <figure className="testimonial-card" key={`${t.name}-${i}`}>
                <Quote size={22} className="quote-icon" aria-hidden="true" />
                <blockquote className="testimonial-quote">{t.text}</blockquote>
                <figcaption className="testimonial-name">— {t.name}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
