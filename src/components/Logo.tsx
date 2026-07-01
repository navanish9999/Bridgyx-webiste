import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
  className?: string;
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export default function Logo({ 
  variant = 'dark', 
  className = '', 
  showTagline = true,
  size = 'md'
}: LogoProps) {
  const textColor = variant === 'dark' ? 'text-navy-900' : 'text-white';
  const taglineColor = variant === 'dark' ? 'text-gold-600' : 'text-gold-500';
  
  // Font sizes for Cormorant letters mapped gracefully
  const fontSizes = {
    sm: 'text-sm sm:text-base',
    md: 'text-lg sm:text-xl md:text-[22px]',
    lg: 'text-2xl sm:text-3xl md:text-[34px]'
  };

  const taglineSizes = {
    sm: 'text-[6px] tracking-[0.25em] mt-0.5',
    md: 'text-[8px] tracking-[0.3em] mt-1',
    lg: 'text-[10px] tracking-[0.35em] mt-1.5'
  };

  return (
    <div id="bridgyx-brand-logo" className={`flex flex-col items-start select-none ${className}`}>
      <div 
        className="flex items-start gap-[0.18em]"
        style={{ fontFamily: '"Cormorant Garamond", serif' }}
      >
        <span className={`font-cormorant font-normal ${fontSizes[size]} ${textColor} leading-none transition-colors duration-300`}>B</span>
        <span className={`font-cormorant font-normal ${fontSizes[size]} ${textColor} leading-none transition-colors duration-300`}>R</span>
        <span className={`font-cormorant font-normal ${fontSizes[size]} ${textColor} leading-none transition-colors duration-300`}>I</span>
        <span className={`font-cormorant font-normal ${fontSizes[size]} ${textColor} leading-none transition-colors duration-300`}>D</span>
        <span className={`font-cormorant font-normal ${fontSizes[size]} ${textColor} leading-none transition-colors duration-300`}>G</span>
        <span 
          className={`font-cormorant font-normal ${fontSizes[size]} ${textColor} inline-block leading-none transition-colors duration-300`}
          style={{ transform: 'scaleY(1.38) translateY(-0.04em)', transformOrigin: 'top center' }}
        >
          Y
        </span>
        <span className={`font-cormorant font-normal ${fontSizes[size]} ${textColor} leading-none transition-colors duration-300`}>X</span>
      </div>
      
      {showTagline && (
        <span 
          id="logo-tagline"
          className={`font-sans font-bold ${taglineSizes[size]} ${taglineColor} uppercase transition-colors duration-300`}
        >
          India Growth Partner
        </span>
      )}
    </div>
  );
}
