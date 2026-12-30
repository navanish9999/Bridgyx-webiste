import React, { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown } from 'lucide-react';
import { useLanguage } from '../../LanguageContext';
import { getLanguageSwitcherLabel } from '../utils/languageSwitcherTranslations';
import './LanguageSwitcher.css';

export default function LanguageSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage, languages, currentLanguageOption } = useLanguage();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="lang-switcher" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lang-switcher-btn"
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        <Globe className="lang-switcher-globe" />
        <span>{currentLanguageOption.short}</span>
        <ChevronDown
          className={`lang-switcher-chevron ${isOpen ? 'lang-switcher-chevron-open' : ''}`}
        />
      </button>

      {isOpen && (
        <div className="lang-switcher-dropdown">
          <div className="lang-switcher-header">
            <span className="lang-switcher-header-label">
              {getLanguageSwitcherLabel(language)}
            </span>
          </div>
          {languages.map((lang) => {
            const isSelected = lang.code === language;
            return (
              <button
                key={lang.code}
                onClick={() => {
                  setLanguage(lang.code);
                  setIsOpen(false);
                }}
                className={`lang-switcher-option ${
                  isSelected ? 'lang-switcher-option-selected' : ''
                }`}
              >
                <span>{lang.label}</span>
                <span className="lang-switcher-short">{lang.short}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
