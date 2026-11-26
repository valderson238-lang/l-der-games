interface BrandMarkProps {
  variant?: 'on-orange' | 'on-light' | 'on-dark';
  className?: string;
}

export function BrandMark({ variant = 'on-orange', className = '' }: BrandMarkProps) {
  const mainColor = variant === 'on-light' ? '#111114' : '#FFFFFF';
  const accentColor = variant === 'on-orange' ? '#FFFFFF' : '#F4750F';
  const dInnerCut = variant === 'on-orange' ? '#F4750F' : variant === 'on-dark' ? '#111114' : '#FFFFFF';

  return (
    <div className={`inline-flex items-center select-none ${className}`} aria-label="Líder Games">
      <svg
        width="132"
        height="40"
        viewBox="0 0 180 54"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-9 w-auto"
      >
        {/* LI */}
        <path d="M6 4H17V25H29V33H6V4Z" fill={mainColor} />
        <path d="M33 4H44V33H33V4Z" fill={mainColor} />
        {/* Stylized D with play arrow */}
        <path
          d="M50 4H71C80.5 4 86 9.5 86 18.5C86 27.5 80.5 33 71 33H50V4Z"
          fill={accentColor}
        />
        <path d="M50 11L74 18.5L50 26V11Z" fill={dInnerCut} />
        {/* ER */}
        <path d="M91 4H117V11H102V15H115V22H102V26H117V33H91V4Z" fill={mainColor} />
        <path
          d="M122 4H142C149.5 4 154 8 154 14C154 18.2 151.5 21.2 147.2 22.5L155 33H142.5L136 23.5H133V33H122V4ZM133 11V17H140.5C142.8 17 144 15.9 144 14C144 12.1 142.8 11 140.5 11H133Z"
          fill={mainColor}
        />
        {/* GAMES spaced */}
        <text
          x="8"
          y="50"
          fill={accentColor}
          fontFamily="Outfit, sans-serif"
          fontSize="12.5"
          fontWeight="600"
          letterSpacing="14.5"
        >
          GAMES
        </text>
      </svg>
    </div>
  );
}

export function PixelHeart({
  className = 'w-8 h-8',
  fill = '#F21D8F',
}: {
  className?: string;
  fill?: string;
}) {
  return (
    <svg
      viewBox="0 0 13 11"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      {/* Black pixel outline */}
      <path
        d="M2 0H5V1H6V2H7V1H8V0H11V1H12V2H13V6H12V7H11V8H10V9H9V10H8V11H5V10H4V9H3V8H2V7H1V6H0V2H1V1H2V0Z"
        fill="#141416"
      />
      {/* Vibrant magenta/pink fill matching Image 1 */}
      <path
        d="M2 1H5V2H6V3H7V2H8V1H11V2H12V6H11V7H10V8H9V9H8V10H5V9H4V8H3V7H2V6H1V2H2V1Z"
        fill={fill}
      />
      {/* Pixel highlight */}
      <rect x="2" y="2" width="1" height="2" fill="#FF8AC7" />
    </svg>
  );
}
