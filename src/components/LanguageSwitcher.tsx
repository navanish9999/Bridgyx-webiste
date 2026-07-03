// LanguageSwitcher.tsx
import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../LanguageContext';
import { Globe, ChevronDown } from 'lucide-react';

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

  const labels: Record<string, string> = {
    en: 'Select Language',
    es: 'Seleccionar idioma',
    fr: 'Choisir la langue',
    de: 'Sprache auswählen',
    ko: '언어 선택',
    ja: '言語を選択',
    ru: 'Выбрать язык',
    zh: '选择语言',
    ar: 'اختر اللغة'
  };

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-x-1.5 px-3 py-2 text-[11px] tracking-widest font-mono font-bold text-navy-900 bg-slate-50 border border-slate-200/60 rounded-xl hover:bg-slate-100 hover:border-slate-300 transition-all cursor-pointer uppercase"
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        <Globe className="w-3.5 h-3.5 text-gold-500" />
        <span>{currentLanguageOption.short}</span>
        <ChevronDown className={`w-3 h-3 text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-[60] max-h-80 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200">
          <div className="px-3 py-1.5 border-b border-slate-50 mb-1">
            <span className="text-[9px] font-bold text-slate-400 tracking-wider uppercase">
              {labels[language] || labels['en']}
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
                <span className="text-[10px] font-mono text-slate-400 font-semibold">{lang.short}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
