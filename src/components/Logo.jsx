export default function Logo({ size = 36 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
      className="logo"
    >
      <rect width="64" height="64" rx="16" fill="var(--color-teal)" />
      <path
        fill="var(--color-bg)"
        d="M32 15c-5 0-8-2-12-2-7.2 0-11.2 6.2-10.1 13.2.8 5.4 2.9 8.4 4.4 14.2 1.2 4.8 2.4 13.6 6.4 13.6 4.2 0 3.1-11 11.3-11s7.1 11 11.3 11c4 0 5.2-8.8 6.4-13.6 1.5-5.8 3.6-8.8 4.4-14.2C55.2 19.2 51.2 13 44 13c-4 0-7 2-12 2z"
      />
    </svg>
  );
}
