import React from 'react';

interface LogoProps {
  variant?: 'full' | 'icon';
  theme?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Logo({
  variant = 'full',
  theme = 'dark',
  size = 'md',
  className = '',
}: LogoProps) {
  const iconDimensions =
    size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-10 h-10' : 'w-8 h-8';
  const textSize =
    size === 'sm' ? 'text-base' : size === 'lg' ? 'text-xl' : 'text-lg';
  const textColor = theme === 'light' ? 'text-[#080F1D]' : 'text-white';

  return (
    <span className={`inline-flex items-center gap-2.5 shrink-0 select-none ${className}`}>
      <svg
        className={iconDimensions}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="hn_logo_grad" x1="6" y1="6" x2="34" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1677FF" />
            <stop offset="100%" stopColor="#20D6C5" />
          </linearGradient>
        </defs>
        <rect
          x="1"
          y="1"
          width="38"
          height="38"
          rx="9"
          fill="#080F1D"
          stroke="#1E3354"
          strokeWidth="1.5"
        />
        {/* Stylized geometric H + digital hash crossbar */}
        <path
          d="M10 9.5H15.5V17.5H24.5V9.5H30V30.5H24.5V22.5H15.5V30.5H10V9.5Z"
          fill="url(#hn_logo_grad)"
        />
        {/* Precision hash nodes */}
        <rect x="17.75" y="11" width="4.5" height="3.2" rx="0.8" fill="#20D6C5" />
        <rect x="17.75" y="25.8" width="4.5" height="3.2" rx="0.8" fill="#1677FF" />
      </svg>

      {variant === 'full' && (
        <span
          className={`font-display font-bold tracking-tight whitespace-nowrap ${textSize} ${textColor}`}
        >
          HASHNOVA
        </span>
      )}
    </span>
  );
}
