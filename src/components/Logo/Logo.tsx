import React from 'react';
import './Logo.css';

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
  size = 'md',
}: LogoProps) {
  return (
    <div
      id="bridgyx-brand-logo"
      className={`brand-logo brand-logo-${variant} brand-logo-${size} ${className}`}
    >
      <div className="brand-logo-letters">
        <span className="brand-logo-letter">B</span>
        <span className="brand-logo-letter">R</span>
        <span className="brand-logo-letter">I</span>
        <span className="brand-logo-letter">D</span>
        <span className="brand-logo-letter">G</span>
        <span className="brand-logo-letter brand-logo-y">Y</span>
        <span className="brand-logo-letter">X</span>
      </div>

      {showTagline && (
        <span id="logo-tagline" className="brand-logo-tagline">
          India Growth Partner
        </span>
      )}
    </div>
  );
}
