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
        <Globe className="w-3.5 h-3.5 text-gold-500" />
        <span>{currentLanguageOption.short}</span>
        <ChevronDown
          className={`w-3 h-3 text-slate-400 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className="lang-switcher-dropdown scrollbar-thin scrollbar-thumb-slate-200">
          <div className="px-3 py-1.5 border-b border-slate-50 mb-1">
            <span className="text-[9px] font-bold text-slate-400 tracking-wider uppercase">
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
                className={`w-full text-left px-4 py-2 text-xs font-medium transition-colors flex items-center justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-gold-50 text-gold-700 font-bold'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-navy-900'
                }`}
              >
                <span>{lang.label}</span>
                <span className="text-[10px] font-mono text-slate-400 font-semibold">
                  {lang.short}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
