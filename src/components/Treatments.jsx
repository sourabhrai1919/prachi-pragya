import { Activity, Link2, ShieldCheck, Smile, Sparkles, Stethoscope } from 'lucide-react';
import { clinicConfig } from '../config/clinic';

const ICONS = {
  consultation: Stethoscope,
  metal: Link2,
  ceramic: Sparkles,
  alignment: Smile,
  malocclusion: Activity,
  retainers: ShieldCheck,
};

export default function Treatments() {
  const { treatments } = clinicConfig;

  return (
    <section id="treatments" className="section treatments">
      <div className="container">
        <div className="section-head section-head--center">
          <p className="eyebrow">Treatments</p>
          <h2 className="section-title">Orthodontic Care &amp; Services</h2>
          <p className="section-sub">
            Personalised treatment options for alignment and bite concerns. Availability of
            specific treatments can be confirmed during consultation.
          </p>
        </div>

        <div className="treatments-grid">
          {treatments.map((treatment) => {
            const Icon = ICONS[treatment.icon] || Sparkles;
            return (
              <article className="treatment-card" key={treatment.title}>
                <span className="card-icon" aria-hidden="true">
                  <Icon size={24} strokeWidth={1.5} />
                </span>
                <h3 className="card-title">{treatment.title}</h3>
                <p className="card-text">{treatment.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
