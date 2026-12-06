import { Clock, ClipboardList, GraduationCap, MapPin, ShieldCheck } from 'lucide-react';
import { clinicConfig } from '../config/clinic';

const ICONS = {
  qualification: GraduationCap,
  planning: ClipboardList,
  professional: ShieldCheck,
  timings: Clock,
  location: MapPin,
};

export default function WhyChooseUs() {
  const { whyChooseUs } = clinicConfig;

  return (
    <section id="why-us" className="section why-us">
      <div className="container">
        <div className="section-head section-head--center">
          <p className="eyebrow">Why Choose Us</p>
          <h2 className="section-title">Care You Can Feel Comfortable With</h2>
          <p className="section-sub">
            Thoughtful, professional orthodontic care in the heart of Kankarbagh.
          </p>
        </div>

        <div className="why-grid">
          {whyChooseUs.map((item) => {
            const Icon = ICONS[item.icon] || ShieldCheck;
            return (
              <article className="why-card" key={item.title}>
                <span className="card-icon card-icon--mint" aria-hidden="true">
                  <Icon size={24} strokeWidth={1.5} />
                </span>
                <h3 className="card-title">{item.title}</h3>
                <p className="card-text">{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
