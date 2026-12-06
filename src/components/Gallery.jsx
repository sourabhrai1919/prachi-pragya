import { useCallback, useEffect, useState } from 'react';
import {
  Building2,
  ChevronLeft,
  ChevronRight,
  Images,
  Sofa,
  Stethoscope,
  User,
  X,
} from 'lucide-react';
import SmartImage from './SmartImage';
import { clinicConfig } from '../config/clinic';

const ICONS = {
  building: Building2,
  sofa: Sofa,
  stethoscope: Stethoscope,
  user: User,
  images: Images,
};

function GalleryTile({ item, index, onOpen }) {
  const [ready, setReady] = useState(false);
  const Icon = ICONS[item.icon] || Images;

  return (
    <button
      type="button"
      className={`gallery-tile${item.featured ? ' gallery-tile--featured' : ''}`}
      disabled={!ready}
      onClick={() => onOpen(index)}
      aria-label={ready ? `View larger photo: ${item.alt}` : item.alt}
    >
      <SmartImage
        className="tile-img"
        src={item.src}
        alt={item.alt}
        label={item.label}
        icon={Icon}
        onStatus={setReady}
      />
    </button>
  );
}

export default function Gallery() {
  const items = clinicConfig.images.gallery;
  const [openIndex, setOpenIndex] = useState(-1);
  const isOpen = openIndex >= 0;

  const close = useCallback(() => setOpenIndex(-1), []);
  const step = useCallback(
    (dir) =>
      setOpenIndex((i) => {
        if (i < 0) return i;
        return (i + dir + items.length) % items.length;
      }),
    [items.length]
  );

  useEffect(() => {
    if (!isOpen) return undefined;
    document.body.classList.add('no-scroll');
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('no-scroll');
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, close, step]);

  return (
    <section id="clinic" className="section gallery">
      <div className="container">
        <div className="section-head section-head--center">
          <p className="eyebrow">Clinic</p>
          <h2 className="section-title">Inside the Clinic</h2>
          <p className="section-sub">
            A look at {clinicConfig.clinic.name}, Kankarbagh, Patna.
          </p>
        </div>

        <div className="gallery-grid">
          {items.map((item, index) => (
            <GalleryTile key={item.src} item={item} index={index} onOpen={setOpenIndex} />
          ))}
        </div>
      </div>

      {isOpen && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={items[openIndex].alt}
          onClick={close}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={close}
            aria-label="Close photo viewer"
          >
            <X size={22} />
          </button>
          {items.length > 1 && (
            <>
              <button
                type="button"
                className="lightbox-nav lightbox-prev"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                aria-label="Previous photo"
              >
                <ChevronLeft size={26} />
              </button>
              <button
                type="button"
                className="lightbox-nav lightbox-next"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                aria-label="Next photo"
              >
                <ChevronRight size={26} />
              </button>
            </>
          )}
          <figure className="lightbox-figure" onClick={(e) => e.stopPropagation()}>
            <SmartImage
              className="lightbox-img"
              src={items[openIndex].src}
              alt={items[openIndex].alt}
              label={items[openIndex].label}
              icon={ICONS[items[openIndex].icon] || Images}
              eager
            />
            <figcaption className="lightbox-caption">{items[openIndex].alt}</figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
