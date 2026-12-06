import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const JOURNEYS = [
  {
    title: 'Crowded teeth',
    before: 'Overlapping front teeth can make cleaning feel difficult.',
    after: 'An orthodontic visit can review alignment options and ways to care for teeth during treatment.',
  },
  {
    title: 'Spacing between teeth',
    before: 'Visible spaces may be a concern when smiling or speaking.',
    after: 'A consultation can identify possible causes and discuss whether orthodontic care may help.',
  },
  {
    title: 'Bite concerns',
    before: 'An uneven bite can feel uncomfortable while chewing.',
    after: 'An orthodontist can assess the bite and explain suitable next steps for the individual.',
  },
  {
    title: 'Teeth that shifted',
    before: 'Teeth can move over time, including after earlier orthodontic treatment.',
    after: 'An assessment can explore why movement happened and discuss care options, including retainers when appropriate.',
  },
  {
    title: 'Planning braces',
    before: 'Choosing an orthodontic treatment can raise questions about timing and care.',
    after: 'A specialist consultation can explain available approaches and what follow-up may involve.',
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const active = JOURNEYS[activeIndex];
  const move = (direction) =>
    setActiveIndex((index) => (index + direction + JOURNEYS.length) % JOURNEYS.length);

  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setInterval(() => move(1), 5000);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section id="testimonials" className="section testimonials">
      <div className="container">
        <div className="section-head section-head--center">
          <p className="eyebrow">Illustrative Examples</p>
          <h2 className="section-title">Orthodontic Care Journeys</h2>
          <p className="section-sub">
            These examples are fictional scenarios, not patient testimonials or promises of results.
            Individual assessments and outcomes vary.
          </p>
        </div>

        <div
          className="journey-carousel"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
          }}
          aria-roledescription="carousel"
          aria-label="Illustrative orthodontic care journeys"
        >
          <article className="journey-card" aria-live="off" aria-atomic="true">
            <p className="journey-count">Example {activeIndex + 1} of {JOURNEYS.length}</p>
            <h3 className="journey-title">{active.title}</h3>
            <div className="journey-before-after">
              <div>
                <h4>Before consultation</h4>
                <p>{active.before}</p>
              </div>
              <div>
                <h4>After consultation</h4>
                <p>{active.after}</p>
              </div>
            </div>
          </article>
          <div className="journey-controls">
            <button type="button" className="journey-arrow" onClick={() => move(-1)} aria-label="Previous example">
              <ChevronLeft size={20} />
            </button>
            <div className="journey-dots" aria-label={`Example ${activeIndex + 1} of ${JOURNEYS.length}`}>
              {JOURNEYS.map((journey, index) => (
                <button
                  key={journey.title}
                  type="button"
                  className={`journey-dot${index === activeIndex ? ' is-active' : ''}`}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show example ${index + 1}: ${journey.title}`}
                  aria-current={index === activeIndex ? 'step' : undefined}
                />
              ))}
            </div>
            <button type="button" className="journey-arrow" onClick={() => move(1)} aria-label="Next example">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
