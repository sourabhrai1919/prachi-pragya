import { useEffect, useRef, useState } from 'react';

/**
 * Renders an image from the given path. If the file is missing or fails
 * to load, a tasteful CSS placeholder (icon + label) is shown instead of
 * a broken image icon.
 *
 * onStatus(optional) is called with `true` when the image loads and
 * `false` when it fails — used by the gallery to enable the lightbox.
 */
export default function SmartImage({
  src,
  alt,
  label,
  icon: Icon,
  className = '',
  onStatus,
  eager = false,
}) {
  const [failed, setFailed] = useState(false);
  const statusRef = useRef(onStatus);
  statusRef.current = onStatus;

  useEffect(() => {
    setFailed(false);
    if (!src) statusRef.current?.(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div className={`img-placeholder ${className}`} role="img" aria-label={alt}>
        <span className="ph-ring" aria-hidden="true">
          {Icon ? <Icon size={26} strokeWidth={1.5} /> : null}
        </span>
        {label ? <span className="ph-label">{label}</span> : null}
      </div>
    );
  }

  return (
    <div className={`smart-image ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => statusRef.current?.(true)}
        onError={() => {
          setFailed(true);
          statusRef.current?.(false);
        }}
      />
    </div>
  );
}
