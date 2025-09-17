
import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { Language, LanguageCode } from '../types';

const FlagNL = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 6" className="w-5 h-5"><path fill="#21468B" d="M0 0h9v6H0z"/><path fill="#FFF" d="M0 0h9v4H0z"/><path fill="#AE1C28" d="M0 0h9v2H0z"/></svg>;
const FlagGB = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 30" className="w-5 h-5"><clipPath id="a"><path d="M0 0v30h60V0z"/></clipPath><path d="M0 0v30h60V0z" fill="#012169"/><path d="M0 0l60 30m0-30L0 30" stroke="#fff" strokeWidth="6"/><path d="M0 0l60 30m0-30L0 30" clipPath="url(#a)" stroke="#C8102E" strokeWidth="4"/><path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10"/><path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6"/></svg>;
const FlagTR = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600" className="w-5 h-5"><path fill="#e30a17" d="M0 0h900v600H0z"/><path fill="#fff" d="M450 300a150 150 0 100-1m-48.4-18.4l-95.1 69.1 36.3-111.8-95.1-69.1h117.6L450 60l36.3 111.8H504l-95.1 69.1 36.3 111.8z"/></svg>;
const FlagPL = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 5" className="w-5 h-5"><path fill="#fff" d="M0 0h8v5H0z"/><path fill="#dc143c" d="M0 2.5h8v2.5H0z"/></svg>;
const FlagBG = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 5 3" className="w-5 h-5"><path d="M0 0h5v3H0z" fill="#fff"/><path d="M0 1h5v2H0z" fill="#d62612"/><path d="M0 1h5v1H0z" fill="#00966e"/></svg>;
const FlagSA = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 600" className="w-5 h-5"><path fill="#006c35" d="M0 0h1200v600H0z"/><text font-family="sans-serif" font-size="120" fill="#fff" text-anchor="middle" x="600" y="380">لَا إِلٰهَ إِلَّا الله مُحَمَّدٌ رَسُولُ الله</text><path fill="none" stroke="#fff" stroke-miterlimit="10" stroke-width="30" d="M127 500l950-25c-51-17-108-32-155-40-42-7-102-12-140-14-105-6-210-6-315 0-101 6-206 18-295 40-20 5-41 10-60 14z"/></svg>;
const FlagDE = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 5 3" className="w-5 h-5"><path d="M0 0h5v3H0z"/><path d="M0 1h5v2H0z" fill="#D00"/><path d="M0 2h5v1H0z" fill="#FFCE00"/></svg>;
const FlagHU = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 6" className="w-5 h-5"><path fill="#436F4D" d="M0 0h9v6H0z"/><path fill="#FFF" d="M0 0h9v4H0z"/><path fill="#CD2A3E" d="M0 0h9v2H0z"/></svg>;
const FlagFR = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600" className="w-5 h-5"><path fill="#fff" d="M0 0h900v600H0z"/><path fill="#002395" d="M0 0h300v600H0z"/><path fill="#ed2939" d="M600 0h300v600H600z"/></svg>;


const languages: Language[] = [
    { code: 'nl', name: 'Nederlands', flag: <FlagNL /> },
    { code: 'en', name: 'English', flag: <FlagGB /> },
    { code: 'tr', name: 'Türkçe', flag: <FlagTR /> },
    { code: 'pl', name: 'Polski', flag: <FlagPL /> },
    { code: 'bg', name: 'Български', flag: <FlagBG /> },
    { code: 'ar', name: 'العربية', flag: <FlagSA /> },
    { code: 'de', name: 'Deutsch', flag: <FlagDE /> },
    { code: 'hu', name: 'Magyar', flag: <FlagHU /> },
    { code: 'fr', name: 'Français', flag: <FlagFR /> },
];

const LanguageSwitcher: React.FC = () => {
    const { language, setLanguage } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const selectedLanguage = languages.find(l => l.code === language) || languages[0];

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleLanguageChange = (code: LanguageCode) => {
        setLanguage(code);
        setIsOpen(false);
    };

    return (
        <div className="relative inline-block text-left" ref={dropdownRef}>
            <div>
                <button
                    type="button"
                    className="inline-flex justify-center items-center w-full rounded-md border-themed shadow-sm px-4 py-2 text-sm font-medium text-primary bg-card-bg hover:bg-page focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 focus:ring-accent-secondary"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {selectedLanguage.flag}
                    <span className="ltr:ml-2 rtl:mr-2 uppercase">{selectedLanguage.code}</span>
                    <svg className="ltr:-mr-1 ltr:ml-2 rtl:-ml-1 rtl:mr-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                </button>
            </div>

            {isOpen && (
                <div className="themed-card origin-top-right absolute rtl:left-0 ltr:right-0 mt-2 w-48 rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                    <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                        {languages.map(lang => (
                            <button
                                key={lang.code}
                                onClick={() => handleLanguageChange(lang.code)}
                                className="w-full text-left flex items-center px-4 py-2 text-sm text-primary hover:bg-page"
                                role="menuitem"
                            >
                                {lang.flag}
                                <span className="ltr:ml-3 rtl:mr-3">{lang.name}</span>
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default LanguageSwitcher;
