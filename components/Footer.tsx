
import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from '../hooks/useTranslation';

const Footer: React.FC = () => {
    const { t } = useTranslation();
    return (
        <footer className="footer-bg footer-text">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h2 className="text-xl font-bold text-white">Alpha Jobs <span className="text-accent-secondary">B.V.</span></h2>
                        <p className="mt-2">{t('heroTitle')}</p>
                    </div>
                    <div>
                        <h3 className="font-semibold text-lg text-white">Nav Links</h3>
                        <ul className="mt-4 space-y-2">
                            <li><NavLink to="/" className="hover:text-accent-secondary">{t('navHome')}</NavLink></li>
                            <li><NavLink to="/employees" className="hover:text-accent-secondary">{t('navEmployees')}</NavLink></li>
                            <li><NavLink to="/employers" className="hover:text-accent-secondary">{t('navEmployers')}</NavLink></li>
                            <li><NavLink to="/about" className="hover:text-accent-secondary">{t('navAbout')}</NavLink></li>
                            <li><NavLink to="/contact" className="hover:text-accent-secondary">{t('navContact')}</NavLink></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold text-lg text-white">{t('contactDetails')}</h3>
                        <ul className="mt-4 space-y-2">
                            <li>Email: info@alpha-jobs.nl</li>
                            <li>Tel/WhatsApp: 06-7776222</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold text-lg text-white">Follow Us</h3>
                        {/* Social media links can go here */}
                    </div>
                </div>
                <div className="mt-8 border-t border-themed pt-8 text-center opacity-70">
                    <p>&copy; {new Date().getFullYear()} Alpha Jobs B.V. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
