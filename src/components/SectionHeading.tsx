import React from 'react';

interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  light?: boolean;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  label,
  title,
  subtitle,
  align = 'center',
  light = false,
  className = '',
}) => {
  const isCenter = align === 'center';

  return (
    <div
      className={`max-w-3xl ${
        isCenter ? 'mx-auto text-center' : 'text-left'
      } ${className}`}
    >
      {label && (
        <span
          className={`text-xs md:text-sm font-semibold tracking-[0.25em] uppercase block mb-3 ${
            light ? 'text-[#E8C9B8]' : 'text-[#B5485D]'
          }`}
        >
          {label}
        </span>
      )}

      <h2
        className={`font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.15] text-balance ${
          light ? 'text-[#FFF9F2]' : 'text-[#6B1425]'
        }`}
      >
        {title}
      </h2>

      {/* Elegant heart divider motif echoing the logo */}
      <div
        className={`flex items-center gap-3 my-4 ${
          isCenter ? 'justify-center' : 'justify-start'
        }`}
      >
        <span
          className={`h-[1px] w-12 sm:w-16 ${
            light ? 'bg-[#E8C9B8]/40' : 'bg-[#6B1425]/30'
          }`}
        />
        <svg
          viewBox="0 0 24 24"
          className={`w-3.5 h-3.5 fill-current ${
            light ? 'text-[#E8C9B8]' : 'text-[#6B1425]'
          }`}
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
        <span
          className={`h-[1px] w-12 sm:w-16 ${
            light ? 'bg-[#E8C9B8]/40' : 'bg-[#6B1425]/30'
          }`}
        />
      </div>

      {subtitle && (
        <p
          className={`text-base sm:text-lg leading-relaxed ${
            light ? 'text-[#FBF1E6]/85' : 'text-[#3A2A2D]/80'
          } ${isCenter ? 'mx-auto' : ''}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
