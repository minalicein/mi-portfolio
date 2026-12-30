import { useId } from 'react';

interface DeliRutaLogoProps {
  className?: string;
}

/**
 * Geometric vector emblem for the fictitious logistics company "DeliRuta Distribución".
 * Crisp at every DPI and self-contained for offline single-file HTML builds.
 */
export function DeliRutaLogo({ className = 'w-8 h-8' }: DeliRutaLogoProps) {
  const id = useId();
  const bgId = `${id}-bg`;
  const routeId = `${id}-route`;
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="DeliRuta Distribución"
    >
      <defs>
        <linearGradient id={bgId} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#143258" />
          <stop offset="100%" stopColor="#0A1A2F" />
        </linearGradient>
        <linearGradient id={routeId} x1="12" y1="34" x2="36" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill={`url(#${bgId})`} />
      <rect
        x="1"
        y="1"
        width="46"
        height="46"
        rx="11"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1.5"
      />
      {/* Stylized "D" shield outline representing delivery route loop */}
      <path
        d="M14 14H23.5C30.4036 14 35.5 18.4772 35.5 24C35.5 29.5228 30.4036 34 23.5 34H14V14Z"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinejoin="round"
        strokeOpacity="0.92"
      />
      {/* Route stroke inside the D */}
      <path
        d="M14 29.5C18.5 29.5 20 20.5 26 20.5H30.5"
        stroke={`url(#${routeId})`}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Origin dot */}
      <circle cx="19.5" cy="24.5" r="2.2" fill="#93C5FD" />
      {/* Destination beacon */}
      <circle cx="30.5" cy="20.5" r="2.8" fill="#F59E0B" />
    </svg>
  );
}
