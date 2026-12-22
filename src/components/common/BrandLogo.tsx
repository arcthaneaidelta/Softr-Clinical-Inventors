import React from 'react';

interface BrandLogoProps {
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showMark?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  tone = 'dark',
  size = 'md',
  showMark = true,
}) => {
  const textColor = tone === 'light' ? 'text-[#F4F2ED]' : 'text-[#27333A]';
  const accentColor = tone === 'light' ? 'bg-[#8FAAB5]' : 'bg-[#617B86]';
  const dotAccent = 'bg-[#B77D69]';

  const sizeClass =
    size === 'sm'
      ? 'text-[17px] tracking-[0.18em]'
      : size === 'lg'
        ? 'text-[26px] tracking-[0.24em]'
        : 'text-[20px] tracking-[0.2em]';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${textColor}`}>
      {showMark && (
        <span className="inline-flex items-center gap-[3px]" aria-hidden="true">
          <span className={`h-[5px] w-[5px] rounded-full ${accentColor}`} />
          <span className={`h-[5px] w-[5px] rotate-45 ${dotAccent}`} />
          <span className={`h-[5px] w-[5px] ${accentColor}`} />
        </span>
      )}
      <span className={`font-serif font-normal uppercase leading-none ${sizeClass}`}>
        INVENDUE
      </span>
    </span>
  );
};
