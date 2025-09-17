import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from '../hooks/useTranslation';

const images = [
    'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1519759142814-620b7c2a47f2?q=80&w=1887&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1516476322813-2921b03fa4a3?q=80&w=1887&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=2069&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1581092913533-2a20a40b8fb4?q=80&w=1887&auto=format&fit=crop',
];

const HeroSection: React.FC = () => {
    const { t } = useTranslation();
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 4000); // Change image every 4 seconds
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative w-full h-[80vh] min-h-[600px] overflow-hidden bg-page">
            {/* Dynamic Background */}
            <div className="absolute inset-0">
                {images.map((src, index) => (
                    <div
                        key={src}
                        className="absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-1000 ease-in-out"
                        style={{
                            backgroundImage: `url(${src})`,
                            opacity: index === currentIndex ? 1 : 0,
                        }}
                    />
                ))}
                <div className="absolute inset-0 bg-black/60 backdrop-blur-md"></div>
            </div>

            <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 h-full items-center gap-8">
                    {/* Text Content */}
                    <div className="text-center lg:text-left rtl:lg:text-right">
                        <h1 className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}>
                            <span className="block xl:inline">Alpha Jobs </span>
                            <span className="block text-accent-primary xl:inline">B.V.</span>
                        </h1>
                        <p className="mt-3 text-base text-slate-200 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                            {t('heroTitle')}
                        </p>
                        <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                            <div className="rounded-md shadow-lg">
                                <Link to="/employees" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-accent-primary hover:opacity-90 md:py-4 md:text-lg md:px-10 transform hover:-translate-y-1 transition-transform duration-300">
                                    {t('heroBtnEmployees')}
                                </Link>
                            </div>
                            <div className="mt-3 sm:mt-0 ltr:sm:ml-3 rtl:sm:mr-3">
                                <Link to="/employers" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-header bg-page hover:opacity-90 md:py-4 md:text-lg md:px-10 transform hover:-translate-y-1 transition-transform duration-300">
                                    {t('heroBtnEmployers')}
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* 3D Carousel */}
                    <div className="relative w-full h-80 flex items-center justify-center [perspective:1000px]">
                       <div className="relative w-full h-full [transform-style:preserve-3d]">
                         {images.map((src, index) => {
                            const relativeIndex = (index - currentIndex + images.length) % images.length;
                            let transform = 'translateX(0) translateZ(-500px) rotateY(0deg) scale(0.5)';
                            let zIndex = 0;
                            let opacity = 0;

                            if (relativeIndex === 0) { // Center
                                transform = 'translateX(0) translateZ(0) rotateY(0deg) scale(1)';
                                zIndex = 3;
                                opacity = 1;
                            } else if (relativeIndex === 1) { // Right
                                transform = 'translateX(60%) translateZ(-150px) rotateY(-45deg) scale(0.8)';
                                zIndex = 2;
                                opacity = 1;
                            } else if (relativeIndex === images.length - 1) { // Left
                                transform = 'translateX(-60%) translateZ(-150px) rotateY(45deg) scale(0.8)';
                                zIndex = 1;
                                opacity = 1;
                            }
                            
                            return (
                                <img
                                    key={src}
                                    src={src}
                                    alt={`Carousel image ${index + 1}`}
                                    className="absolute top-0 left-0 w-full h-full object-cover rounded-xl shadow-2xl transition-all duration-1000 ease-in-out glow-on-hover"
                                    style={{
                                        transform: transform,
                                        zIndex: zIndex,
                                        opacity: opacity,
                                    }}
                                />
                            );
                        })}
                       </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const WhyUsSection: React.FC = () => {
    const { t } = useTranslation();
    const features = [
        { name: t('whyUs1'), icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg> },
        { name: t('whyUs2'), icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg> },
        { name: t('whyUs3'), icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9V3m0 18a9 9 0 009-9m-9 9a9 9 0 00-9-9" /></svg> },
        { name: t('whyUs4'), icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg> }
    ];
    return (
        <div className="py-16 sm:py-24 bg-page">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-base text-link font-semibold tracking-wide uppercase">{t('whyUsTitle')}</h2>
                    <p className="mt-2 text-3xl font-extrabold text-primary tracking-tight sm:text-4xl">
                        A better way to find work
                    </p>
                </div>
                <div className="mt-12">
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                        {features.map((feature) => (
                            <div key={feature.name} className="pt-6">
                                <div className="flow-root themed-card rounded-xl px-6 pb-8 shadow-lg transform hover:-translate-y-2 transition-transform duration-300 glow-on-hover">
                                    <div className="-mt-6">
                                        <div>
                                            <span className="inline-flex items-center justify-center p-3 bg-accent-secondary rounded-md shadow-lg">
                                                {feature.icon}
                                            </span>
                                        </div>
                                        <h3 className="mt-8 text-lg font-medium text-primary tracking-tight">{feature.name}</h3>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};


const IndustriesSection: React.FC = () => {
    const { t } = useTranslation();
    const industries = t('industriesList');
    return (
        <div className="py-16 sm:py-24 bg-page">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="themed-card p-8 sm:p-12 rounded-2xl shadow-2xl glow-on-hover transition-shadow duration-300">
                    <div className="text-center">
                        <h2 className="text-3xl font-extrabold text-primary">{t('industriesTitle')}</h2>
                        <p className="mt-4 text-lg text-secondary max-w-2xl mx-auto">
                            We specialize in a wide range of sectors to meet your business needs. Explore our key industries.
                        </p>
                    </div>
                    <div className="mt-10 flex flex-wrap justify-center items-center gap-4">
                        {industries.map((industry: string) => (
                             <span 
                                key={industry} 
                                className="px-6 py-3 bg-page text-primary rounded-full text-base font-medium shadow-sm hover:shadow-lg hover:bg-accent-primary hover:text-white transform hover:scale-110 transition-all duration-300 cursor-pointer">
                                {industry}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

const TestimonialsSection: React.FC = () => {
    const { t } = useTranslation();
    return (
        <section className="bg-page py-16 sm:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-primary">{t('testimonialsTitle')}</h2>
                </div>
                <div className="mt-10 grid gap-8 lg:grid-cols-2">
                    <blockquote className="themed-card p-8 rounded-xl shadow-lg glow-on-hover">
                        <p className="text-lg text-secondary">"{t('testimonial1')}"</p>
                        <footer className="mt-4 text-base font-semibold text-primary">- Company A</footer>
                    </blockquote>
                    <blockquote className="themed-card p-8 rounded-xl shadow-lg glow-on-hover">
                        <p className="text-lg text-secondary">"{t('testimonial2')}"</p>
                        <footer className="mt-4 text-base font-semibold text-primary">- Company B</footer>
                    </blockquote>
                </div>
            </div>
        </section>
    );
};

const CtaSection: React.FC = () => {
    const { t } = useTranslation();
    return (
        <div className="bg-gradient-to-r from-blue-700 to-blue-900">
            <div className="max-w-2xl mx-auto text-center py-16 px-4 sm:py-20 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                    <span className="block">{t('ctaTitle')}</span>
                </h2>
                <Link to="/contact" className="mt-8 w-full inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-blue-600 bg-white hover:bg-blue-50 sm:w-auto shadow-lg transform hover:scale-105 transition-transform duration-300">
                    {t('ctaButton')}
                </Link>
            </div>
        </div>
    );
}

const HomePage: React.FC = () => {
    return (
        <div className="bg-page">
            <HeroSection />
            <WhyUsSection />
            <IndustriesSection />
            <TestimonialsSection />
            <CtaSection />
        </div>
    );
};

export default HomePage;
