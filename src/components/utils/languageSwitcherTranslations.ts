import type { LanguageCode } from '../../translations';

export const languageSwitcherLabels: Record<LanguageCode, string> = {
  en: 'Select Language',
  es: 'Seleccionar idioma',
  fr: 'Choisir la langue',
  de: 'Sprache auswählen',
  ko: '언어 선택',
  ja: '言語を選択',
  ru: 'Выбрать язык',
  zh: '选择语言',
  ar: 'اختر اللغة',
};

export function getLanguageSwitcherLabel(language: LanguageCode): string {
  return languageSwitcherLabels[language] || languageSwitcherLabels.en;
}
