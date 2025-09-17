
import React, { useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';

const EmployerForm: React.FC = () => {
    const { t } = useTranslation();
    const [formData, setFormData] = useState({
        companyName: '',
        contactPerson: '',
        email: '',
        phone: '',
        projectType: '',
        projectLocation: '',
        numEmployees: '',
        dateFrom: '',
        dateTo: '',
        requirements: '',
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const generateMessageBody = () => {
      return `New Employer Request:
-------------------------
Company Name: ${formData.companyName}
Contact Person: ${formData.contactPerson}
Email: ${formData.email}
Phone: ${formData.phone}
Project Type: ${formData.projectType}
Project Location: ${formData.projectLocation}
Number of Employees: ${formData.numEmployees}
Employment Period: ${formData.dateFrom} to ${formData.dateTo}
Requirements: ${formData.requirements}
      `;
    };

    const handleEmailSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        const subject = `New Employer Request: ${formData.companyName}`;
        const body = generateMessageBody();
        const mailtoLink = `mailto:info@alpha-jobs.nl?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.open(mailtoLink, '_blank');
        setSubmitted(true);
    };
    
    const handleWhatsAppSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        const subject = `New Employer Request: ${formData.companyName}`;
        const body = generateMessageBody();
        const fullMessage = `${subject}\n\n${body}`;
        const whatsappLink = `https://wa.me/31677762222?text=${encodeURIComponent(fullMessage)}`;
        window.open(whatsappLink, '_blank');
        setSubmitted(true);
    };

    const projectTypes = t('formProjectTypeList');
    const inputStyle = "mt-1 block w-full rounded-lg themed-input border-transparent shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50 transition duration-300";


    if (submitted) {
        return (
            <div className="text-center py-16 px-4">
                <h2 className="text-3xl font-bold text-success">{t('formRequestSuccess')}</h2>
                <p className="mt-4 text-lg text-secondary">We will review your request and contact you shortly.</p>
            </div>
        );
    }

    return (
        <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="companyName" className="block text-sm font-medium text-secondary">{t('formCompanyName')}</label>
                    <input type="text" name="companyName" id="companyName" required className={inputStyle} onChange={handleChange} />
                </div>
                <div>
                    <label htmlFor="contactPerson" className="block text-sm font-medium text-secondary">{t('formContactPerson')}</label>
                    <input type="text" name="contactPerson" id="contactPerson" required className={inputStyle} onChange={handleChange} />
                </div>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-secondary">{t('formEmail')}</label>
                    <input type="email" name="email" id="email" required className={inputStyle} onChange={handleChange} />
                </div>
                <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-secondary">{t('formPhone')}</label>
                    <input type="tel" name="phone" id="phone" required className={inputStyle} onChange={handleChange} />
                </div>
                 <div>
                    <label htmlFor="projectType" className="block text-sm font-medium text-secondary">{t('formProjectType')}</label>
                    <select id="projectType" name="projectType" onChange={handleChange} className={inputStyle}>
                        <option value="">Select...</option>
                        {projectTypes.map((type: string) => <option key={type}>{type}</option>)}
                    </select>
                </div>
                 <div>
                    <label htmlFor="projectLocation" className="block text-sm font-medium text-secondary">{t('formProjectLocation')}</label>
                    <input type="text" name="projectLocation" id="projectLocation" required className={inputStyle} onChange={handleChange} />
                </div>
                <div>
                    <label htmlFor="numEmployees" className="block text-sm font-medium text-secondary">{t('formNumEmployees')}</label>
                    <input type="number" name="numEmployees" id="numEmployees" min="1" required className={inputStyle} onChange={handleChange} />
                </div>
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-secondary">{t('formEmploymentPeriod')}</label>
                    <div className="flex items-center space-x-4">
                        <input type="date" name="dateFrom" aria-label={t('formDateFrom')} required className={inputStyle} onChange={handleChange} />
                        <span className="text-secondary">-</span>
                        <input type="date" name="dateTo" aria-label={t('formDateTo')} required className={inputStyle} onChange={handleChange} />
                    </div>
                </div>
            </div>
            <div>
                <label htmlFor="requirements" className="block text-sm font-medium text-secondary">{t('formRequirements')}</label>
                <textarea name="requirements" id="requirements" rows={4} className={inputStyle} onChange={handleChange}></textarea>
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

const EmployersPage: React.FC = () => {
    const { t } = useTranslation();
    const benefits = t('formWhyCooperateList');
    return (
        <div className="py-16 sm:py-24 bg-page">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h1 className="text-3xl font-extrabold text-primary sm:text-4xl lg:text-5xl">
                        {t('employersTitle')}
                    </h1>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-secondary">
                        Let us find the perfect candidates for your projects.
                    </p>
                </div>
                <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2">
                        <div className="themed-card p-8 sm:p-12 rounded-xl shadow-2xl glow-on-hover">
                            <EmployerForm />
                        </div>
                    </div>
                    <div className="space-y-8">
                        <div className="themed-card p-8 rounded-xl shadow-2xl glow-on-hover">
                             <h2 className="text-2xl font-bold text-header">{t('formWhyCooperate')}</h2>
                             <ul className="mt-6 space-y-4">
                                {benefits.map((benefit: string) => (
                                    <li key={benefit} className="flex items-start">
                                        <svg className="flex-shrink-0 h-6 w-6 text-green-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                        <span className="ltr:ml-3 rtl:mr-3 text-secondary font-medium">{benefit}</span>
                                    </li>
                                ))}
                             </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EmployersPage;
