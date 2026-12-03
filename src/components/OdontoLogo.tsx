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
  const titleColor = darkText ? '#1B1916' : '#FAF8F4';
  const subColor = darkText ? '#5C564D' : '#D4B46A';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Circular emblem inspired by Odonto Express Digital brand mark */}
      <svg
        width={compact ? 38 : 44}
        height={compact ? 38 : 44}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="32" cy="32" r="30" fill="#FFFFFF" stroke="#B89342" strokeWidth="1.75" />
        <circle cx="32" cy="32" r="26.5" stroke="#D4B46A" strokeOpacity="0.45" strokeWidth="0.75" />
        {/* Faceted geometric tooth/diamond emblem */}
        <path
          d="M21 21.5L32 15.5L43 21.5L45.5 31.5L38.5 46.5L34.2 38.5L32 36L29.8 38.5L25.5 46.5L18.5 31.5L21 21.5Z"
          stroke="#B89342"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M21 21.5L32 27.5L43 21.5"
          stroke="#B89342"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M25.5 24L32 20.5L38.5 24L32 31.5L25.5 24Z"
          stroke="#B89342"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        <path
          d="M32 27.5V36"
          stroke="#B89342"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className="font-sans text-[15px] font-bold tracking-[0.16em] uppercase"
          style={{ color: titleColor }}
        >
          ODONTO
        </span>
        <span
          className="mt-0.5 font-sans text-[9px] font-semibold tracking-[0.26em] uppercase"
          style={{ color: subColor }}
        >
          EXPRESS DIGITAL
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

