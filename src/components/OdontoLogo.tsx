import React from 'react';

interface OdontoLogoProps {
  className?: string;
  compact?: boolean;
  darkText?: boolean;
}

export const OdontoLogo: React.FC<OdontoLogoProps> = ({
  className = '',
  compact = false,
  darkText = true,
}) => {
  const brandColor = darkText ? '#E04826' : '#FCA5A5';
  const subColor = darkText ? '#18181B' : '#F4F4F5';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Circular emblem inspired by OralDents Centro Odontológico mark */}
      <svg
        width={compact ? 38 : 44}
        height={compact ? 38 : 44}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="32" cy="32" r="30" fill="#FFFFFF" stroke="#C81E1E" strokeWidth="1.9" />
        <circle cx="32" cy="32" r="26.5" stroke="#E04826" strokeOpacity="0.35" strokeWidth="0.9" />
        {/* Friendly outlined tooth mark */}
        <path
          d="M22.5 21C19.5 21 17.5 23.6 17.8 27C18.2 31.8 21.3 36.2 22.8 43.2C23.3 45.6 25.9 46.2 27.1 44.1L30.2 38.6C31 37.2 33 37.2 33.8 38.6L36.9 44.1C38.1 46.2 40.7 45.6 41.2 43.2C42.7 36.2 45.8 31.8 46.2 27C46.5 23.6 44.5 21 41.5 21C38.8 21 36.4 22.3 34.4 23.2C32.9 23.9 31.1 23.9 29.6 23.2C27.6 22.3 25.2 21 22.5 21Z"
          fill="#FFF5F5"
          stroke="#18181B"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Smile shine curve inside tooth */}
        <path
          d="M25.5 28C29 31 35 31 38.5 28"
          stroke="#C81E1E"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className="font-display text-[21px] font-bold tracking-tight"
          style={{ color: brandColor }}
        >
          OralDents
        </span>
        <span
          className="mt-0.5 font-sans text-[9.5px] font-semibold tracking-[0.18em] uppercase"
          style={{ color: subColor }}
        >
          Centro Odontológico
        </span>
      </div>
    </div>
  );
};

export const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);
