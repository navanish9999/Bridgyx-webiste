export type LanguageCode = 'en' | 'es' | 'fr' | 'de' | 'ko' | 'ja' | 'ru' | 'zh' | 'ar';

export interface LanguageOption {
  code: LanguageCode;
  label: string; // Native name
  short: string; // ENG, SPN, FRN, GER, KOR, JPN, RUS, CHN, ARB
}

export const languages: LanguageOption[] = [
  { code: 'en', label: 'English', short: 'ENG' },
  { code: 'es', label: 'Español', short: 'SPN' },
  { code: 'fr', label: 'Français', short: 'FRN' },
  { code: 'de', label: 'Deutsch', short: 'GER' },
  { code: 'ko', label: '한국어', short: 'KOR' },
  { code: 'ja', label: '日本語', short: 'JPN' },
  { code: 'ru', label: 'Русский', short: 'RUS' },
  { code: 'zh', label: '中文', short: 'CHN' },
  { code: 'ar', label: 'العربية', short: 'ARB' },
];
