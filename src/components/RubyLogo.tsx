import React from 'react';

interface RubyLogoProps {
  variant?: 'burgundy' | 'cream' | 'white';
  layout?: 'full' | 'horizontal' | 'compact' | 'symbol';
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const RubyLogo: React.FC<RubyLogoProps> = ({
  variant = 'burgundy',
  layout = 'horizontal',
  className = '',
  size = 'md',
}) => {
  const primaryColor =
    variant === 'burgundy'
      ? '#6B1425'
      : variant === 'cream'
      ? '#FBF1E6'
      : '#FFFFFF';

  const accentColor =
    variant === 'burgundy'
      ? '#B5485D'
      : variant === 'cream'
      ? '#E8C9B8'
      : '#FFFFFF';

  // Sizing map for horizontal navbar vs full hero
  const heightClasses = {
    sm: 'h-10',
    md: 'h-12',
    lg: 'h-16',
    xl: 'h-24 md:h-32',
  }[size];

  if (layout === 'symbol') {
    return (
      <svg
        viewBox="0 0 160 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${heightClasses} w-auto transition-transform duration-300 ${className}`}
        aria-label="Ruby's Heart Foundation Emblem"
      >
        {/* Heart outer curves */}
        <path
          d="M80 128C76 124 32 94 22 62C12 30 36 12 58 22C66 26 74 34 80 42C86 34 94 26 102 22C124 12 148 30 138 62C128 94 84 124 80 128Z"
          stroke={primaryColor}
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Cradling / Caring Hand inside heart */}
        <path
          d="M74 100C68 93 68 82 72 73C74 67 79 63 82 68C84 72 82 79 80 84C84 76 90 72 94 76C96 78 95 85 91 91C94 85 100 82 103 87C104 90 100 97 96 101C89 107 80 109 74 112C67 114 60 110 58 104C56 97 61 91 67 90"
          stroke={primaryColor}
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill={primaryColor}
        />
      </svg>
    );
  }

  if (layout === 'horizontal') {
    return (
      <div className={`flex items-center gap-3.5 select-none ${className}`}>
        {/* Heart Emblem */}
        <svg
          viewBox="0 0 160 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`${heightClasses} w-auto shrink-0 drop-shadow-sm`}
          aria-hidden="true"
        >
          {/* Heart outer curve */}
          <path
            d="M80 128C76 124 32 94 22 62C12 30 36 12 58 22C66 26 74 34 80 42C86 34 94 26 102 22C124 12 148 30 138 62C128 94 84 124 80 128Z"
            stroke={primaryColor}
            strokeWidth="7.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* Caring hand nestled inside */}
          <path
            d="M74 100C68 93 68 82 72 73C74 67 79 63 82 68C84 72 82 79 80 84C84 76 90 72 94 76C96 78 95 85 91 91C94 85 100 82 103 87C104 90 100 97 96 101C89 107 80 109 74 112C67 114 60 110 58 104C56 97 61 91 67 90"
            stroke={primaryColor}
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill={primaryColor}
          />
        </svg>

        {/* Text Lockup */}
        <div className="flex flex-col justify-center text-left">
          <div className="flex items-baseline gap-1.5">
            <span
              className="font-serif font-bold tracking-wider text-xl sm:text-2xl leading-none"
              style={{ color: primaryColor }}
            >
              RUBY&apos;S HEART
            </span>
          </div>
          <div className="flex items-center gap-1.5 mt-1">
            <span
              className="text-[10px] sm:text-[11px] font-medium tracking-[0.25em] uppercase leading-none"
              style={{ color: primaryColor }}
            >
              FOUNDATION
            </span>
            <span
              className="text-[9px] tracking-widest uppercase hidden md:inline-block font-light"
              style={{ color: accentColor }}
            >
              • Compassion • Care • Impact
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Full Stacked Logo (Matching the official rhf emblem composition)
  return (
    <div
      className={`flex flex-col items-center justify-center text-center select-none ${className}`}
    >
      <svg
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-[280px] sm:max-w-[340px] md:max-w-[380px] h-auto drop-shadow-sm"
        aria-label="Ruby's Heart Foundation Official Logo"
      >
        {/* Top Heart and Caring Hand */}
        <g transform="translate(120, 20) scale(1)">
          {/* Elegant heart ribbon curves */}
          <path
            d="M80 120C76 116 34 88 25 58C16 28 38 12 58 20C66 24 74 31 80 38C86 31 94 24 102 20C122 12 144 28 135 58C126 88 84 116 80 120Z"
            stroke={primaryColor}
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* Graceful palm and fingers */}
          <path
            d="M74 95C69 88 69 78 72 70C74 65 78 61 81 65C83 69 81 75 79 80C83 73 88 69 92 73C94 75 93 81 89 87C92 82 97 79 100 83C101 86 98 92 94 96C88 101 80 104 74 106C68 108 61 105 59 99C57 93 62 87 67 86"
            stroke={primaryColor}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill={primaryColor}
          />
        </g>

        {/* Large R H F Monogram */}
        <text
          x="200"
          y="235"
          textAnchor="middle"
          fill={primaryColor}
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="116"
          fontWeight="700"
          letterSpacing="4"
        >
          RHF
        </text>

        {/* Decorative Divider Line with Heart */}
        <line
          x1="70"
          y1="258"
          x2="180"
          y2="258"
          stroke={primaryColor}
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M200 264C198.5 262.5 193 257.5 193 254.5C193 252 195 250 197.5 250C199 250 200 251 200 252C200 251 201 250 202.5 250C205 250 207 252 207 254.5C207 257.5 201.5 262.5 200 264Z"
          fill={primaryColor}
        />
        <line
          x1="220"
          y1="258"
          x2="330"
          y2="258"
          stroke={primaryColor}
          strokeWidth="1.75"
          strokeLinecap="round"
        />

        {/* RUBY'S HEART */}
        <text
          x="200"
          y="298"
          textAnchor="middle"
          fill={primaryColor}
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="31"
          fontWeight="600"
          letterSpacing="6"
        >
          RUBY&apos;S HEART
        </text>

        {/* — FOUNDATION — */}
        <text
          x="200"
          y="328"
          textAnchor="middle"
          fill={primaryColor}
          fontFamily="'Plus Jakarta Sans', sans-serif"
          fontSize="14"
          fontWeight="500"
          letterSpacing="9"
        >
          ― FOUNDATION ―
        </text>

        {/* COMPASSION • CARE • IMPACT */}
        <text
          x="200"
          y="355"
          textAnchor="middle"
          fill={accentColor}
          fontFamily="'Plus Jakarta Sans', sans-serif"
          fontSize="11.5"
          fontWeight="500"
          letterSpacing="4"
        >
          COMPASSION • CARE • IMPACT
        </text>
      </svg>
    </div>
  );
};
export default RubyLogo;
