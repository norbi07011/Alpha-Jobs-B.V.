export type LanguageCode = 'nl' | 'en' | 'tr' | 'pl' | 'bg' | 'ar' | 'de' | 'hu' | 'fr';

export interface Language {
  code: LanguageCode;
  name: string;
  flag: React.ReactNode;
}

export type Translations = {
  [key in LanguageCode]: {
    [key: string]: any;
  };
};

export interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (language: LanguageCode) => void;
  // FIX: Changed return type from `string` to `any` to allow for translation keys that return arrays of strings.
  t: (key: string) => any;
}

export type Theme = 'light' | 'dark' | 'neon';

export interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}
