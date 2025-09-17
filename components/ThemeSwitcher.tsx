import React from 'react';
import { useTheme } from '../hooks/useTheme';
import { Theme } from '../types';

const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

const MoonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
  </svg>
);

const SparklesIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m11-1V5m2 2h-4m-1 12v-4m2 2h-4M12 3v4m-2 2h4m-1 12v-4m2 2h-4" />
    </svg>
);


const ThemeSwitcher: React.FC = () => {
  const { theme, setTheme } = useTheme();
  
  const themes: Theme[] = ['dark', 'light', 'neon'];

  const cycleTheme = () => {
    const currentIndex = themes.indexOf(theme);
    const nextIndex = (currentIndex + 1) % themes.length;
    setTheme(themes[nextIndex]);
  };
  
  const getIcon = () => {
      switch(theme) {
          case 'light': return <MoonIcon />; // When light, show icon to switch to dark
          case 'dark': return <SparklesIcon />; // When dark, show icon to switch to neon
          case 'neon': return <SunIcon />; // When neon, show icon to switch to light
          default: return <MoonIcon />;
      }
  };

  const getNextThemeName = () => {
    const currentIndex = themes.indexOf(theme);
    const nextIndex = (currentIndex + 1) % themes.length;
    return themes[nextIndex];
  }

  return (
    <div className="theme-switcher">
      <button 
        onClick={cycleTheme}
        className="theme-switcher-btn"
        aria-label={`Switch to ${getNextThemeName()} theme`}
        title={`Switch to ${getNextThemeName()} theme`}
      >
        {getIcon()}
      </button>
    </div>
  );
};

export default ThemeSwitcher;
