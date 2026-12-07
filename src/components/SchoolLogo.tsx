import { useState } from 'react';
import { SCHOOL_INFO } from '../data/curriculum';

interface SchoolLogoProps {
  className?: string;
  sizeClass?: string;
}

export function SchoolLogo({ className = '', sizeClass = 'h-12 w-12' }: SchoolLogoProps) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div
        className={`${sizeClass} ${className} flex shrink-0 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300`}
        aria-label={`Logo ${SCHOOL_INFO.schoolName}`}
      >
        <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true">
          <path
            d="M20 4L34 10V20C34 28.5 27.9 34.4 20 37C12.1 34.4 6 28.5 6 20V10L20 4Z"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <circle cx="20" cy="15" r="3" fill="currentColor" />
          <path d="M13 24H27M20 18V28" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} ${className} flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-1 shadow-xs dark:border-slate-700 dark:bg-slate-900`}
    >
      <img
        src={SCHOOL_INFO.logoUrl}
        alt={`Logo ${SCHOOL_INFO.schoolName}`}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="h-full w-full object-contain"
      />
    </div>
  );
}
