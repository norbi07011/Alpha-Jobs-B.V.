
import React, { useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';

const ContactForm: React.FC = () => {
    const { t } = useTranslation();
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const generateMessageBody = () => {
        return `New message from contact form:
---------------------------------
Full Name: ${formData.fullName}
Email: ${formData.email}
Phone: ${formData.phone || 'N/A'}
Subject: ${formData.subject}
Message: 
${formData.message}
        `;
    };

    const handleEmailSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        const subject = `Contact Form: ${formData.subject} - ${formData.fullName}`;
        const body = generateMessageBody();
        const mailtoLink = `mailto:info@alpha-jobs.nl?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.open(mailtoLink, '_blank');
        setSubmitted(true);
    };

    const handleWhatsAppSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        const subject = `Contact Form: ${formData.subject} - ${formData.fullName}`;
        const body = generateMessageBody();
        const fullMessage = `${subject}\n\n${body}`;
        const whatsappLink = `https://wa.me/31677762222?text=${encodeURIComponent(fullMessage)}`;
        window.open(whatsappLink, '_blank');
        setSubmitted(true);
    };
    
    const subjects = t('formSubjectOptions');
    const inputStyle = "mt-1 block w-full rounded-lg themed-input border-transparent shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50 transition duration-300";

    if (submitted) {
        return (
            <div className="text-center py-16 px-4">
                <h2 className="text-3xl font-bold text-success">{t('formRequestSuccess')}</h2>
                 <p className="mt-4 text-lg text-secondary">Thank you for your message. We will get back to you shortly.</p>
            </div>
        );
    }

    return (
        <form className="space-y-6">
            <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-secondary">{t('formFullName')}</label>
                <input type="text" name="fullName" id="fullName" required className={inputStyle} onChange={handleChange} />
            </div>
            <div>
                <label htmlFor="email" className="block text-sm font-medium text-secondary">{t('formEmail')}</label>
                <input type="email" name="email" id="email" required className={inputStyle} onChange={handleChange} />
            </div>
            <div>
                <label htmlFor="phone" className="block text-sm font-medium text-secondary">{t('formPhone')}</label>
                <input type="tel" name="phone" id="phone" className={inputStyle} onChange={handleChange} />
            </div>
            <div>
                <label htmlFor="subject" className="block text-sm font-medium text-secondary">{t('formSubject')}</label>
                <select id="subject" name="subject" required className={inputStyle} onChange={handleChange}>
                    <option value="">Select...</option>
                    {subjects.map((s: string) => <option key={s}>{s}</option>)}
                </select>
            </div>
            <div>
                <label htmlFor="message" className="block text-sm font-medium text-secondary">{t('formMessage')}</label>
                <textarea name="message" id="message" rows={4} required className={inputStyle} onChange={handleChange}></textarea>
            </div>
             <div className="pt-5 border-t border-themed">
                <div className="grid grid-cols-1 gap-y-4 sm:grid-cols-2 sm:gap-x-4">
                    <button type="button" onClick={handleEmailSubmit} className="w-full inline-flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-lg text-base font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transform hover:-translate-y-1 transition-all duration-300">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ltr:mr-2 rtl:ml-2" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                        </svg>
                        {t('formSendEmail')}
                    </button>
                    <button type="button" onClick={handleWhatsAppSubmit} className="w-full inline-flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-lg text-base font-medium text-white bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transform hover:-translate-y-1 transition-all duration-300">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ltr:mr-2 rtl:ml-2" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.886-.001 2.267.651 4.39 1.88 6.161l-1.004 3.657 3.732-1.001z" />
                        </svg>
                        {t('formSendWhatsApp')}
                    </button>
                </div>
            </div>
        </form>
    );
};

const ContactPage: React.FC = () => {
    const { t } = useTranslation();
    const whatsappNumber = "31677762222";
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello Alpha Jobs!")}`;

    return (
        <div className="py-16 sm:py-24 bg-page">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-3xl font-extrabold text-primary sm:text-4xl lg:text-5xl">
                        {t('contactTitle')}
                    </h1>
                     <p className="mt-4 max-w-2xl mx-auto text-lg text-secondary">
                        We're here to help. Reach out to us anytime.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div className="themed-card p-8 rounded-xl shadow-2xl glow-on-hover">
                            <h2 className="text-xl font-bold text-header">{t('contactDetails')}</h2>
                            <div className="mt-4 space-y-3 text-secondary">
                                <p><strong>Alpha Jobs B.V.</strong></p>
                                <p>Email: <a href="mailto:info@alpha-jobs.nl" className="text-link hover:underline">info@alpha-jobs.nl</a></p>
                                <p>Tel/WhatsApp: <a href={`tel:+${whatsappNumber}`} className="text-link hover:underline">06-7776222</a></p>
                            </div>
                            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="mt-6 w-full inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-md text-base font-medium text-white bg-green-500 hover:bg-green-600 transform hover:scale-105 transition-transform duration-300">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ltr:mr-2 rtl:ml-2" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.886-.001 2.267.651 4.39 1.88 6.161l-1.004 3.657 3.732-1.001z" />
                                </svg>
                                {t('ctaWhatsapp')}
                            </a>
                        </div>
                        <div className="themed-card p-8 rounded-xl shadow-2xl glow-on-hover">
                            <h3 className="text-xl font-bold text-header">Location</h3>
                            <div className="mt-4 h-64 bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden">
                               <iframe 
                                   src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2435.996160919427!2d4.8951679158021!3d52.3702159797865!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c609c1b3ac8b9f%3A0x7d2b4a3c8e0a3f0!2sDam%20Square%2C%20Amsterdam%2C%20Netherlands!5e0!3m2!1sen!2sus!4v1628886980098!5m2!1sen!2sus"
                                   width="100%"
                                   height="100%"
                                   style={{ border: 0 }}
                                   allowFullScreen={false}
                                   loading="lazy"
                                   title="Google Maps Location"
                                ></iframe>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-2 themed-card p-8 sm:p-12 rounded-xl shadow-2xl glow-on-hover">
                         <h2 className="text-2xl font-bold text-header mb-6">{t('contactFormTitle')}</h2>
                        <ContactForm />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
