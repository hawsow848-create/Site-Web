import type { SVGProps } from 'react';

interface BrandMarkProps extends SVGProps<SVGSVGElement> {
  readonly variant?: 'light' | 'dark';
}

export function BrandMark({
  variant = 'dark',
  className = 'h-7 w-7 shrink-0',
  ...props
}: BrandMarkProps) {
  const primary = variant === 'light' ? '#FFFFFF' : '#102A43';
  const secondary = '#168AAD';
  const accent = '#D5A33A';

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        rx="4"
        stroke={primary}
        strokeWidth="1.75"
      />
      <path
        d="M11 23.5V12.5H19.5"
        stroke={primary}
        strokeWidth="2"
        strokeLinecap="square"
      />
      <path
        d="M25 12.5V23.5H16.5"
        stroke={secondary}
        strokeWidth="2"
        strokeLinecap="square"
      />
      <rect x="16" y="16" width="4" height="4" fill={accent} />
    </svg>
  );
}
