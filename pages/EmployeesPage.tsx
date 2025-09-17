
import React, { useState, useMemo } from 'react';
import { useTranslation } from '../hooks/useTranslation';

const EmployeeForm: React.FC = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    fullName: '',
    dob: '',
    nationality: '',
    address: '',
    email: '',
    phone: '',
    bsn: '',
    kvk: '',
    btw: '',
    cv: null as File | null,
    experience: [] as string[],
    vca: '',
    transport: '',
    availability: '',
    tools: [] as string[],
    consent: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const professionToolsMapping: Record<string, string[]> = useMemo(() => ({
    [t('formExpCarpenter')]: [t('toolDrill'), t('toolSaw'), t('toolHammer'), t('toolLadder'), t('toolMeasuringTape'), t('toolLevel')],
    [t('formExpWindow')]: [t('toolDrill'), t('toolSealantGun'), t('toolCrowbar'), t('toolLevel'), t('toolScrewdriver')],
    [t('formExpJointing')]: [t('toolTrowel'), t('toolSpatula')],
    [t('formExpMason')]: [t('toolTrowel'), t('toolHammer'), t('toolLevel'), t('toolMixer')],
    [t('formExpEarthworks')]: [t('toolShovel'), t('toolCrowbar')],
    [t('formExpOperator')]: [],
    [t('formExpPlasterer')]: [t('toolTrowel'), t('toolSpatula'), t('toolMixer')],
    [t('formExpTiler')]: [t('toolTilingTrowel'), t('toolTileCutter'), t('toolLevel'), t('toolMixer')],
    [t('formExpPainter')]: [t('toolPaintBrush'), t('toolPaintRoller'), t('toolSpatula'), t('toolLadder')],
    [t('formExpElectrician')]: [t('toolPliers'), t('toolScrewdriver'), t('toolDrill'), t('toolMeasuringTape')],
    [t('formExpPlumber')]: [t('toolWrench'), t('toolPliers'), t('toolSaw')],
    [t('formExpWelder')]: [t('toolWeldingMachine'), t('toolHammer'), t('toolPliers')],
    [t('formExpScaffolder')]: [t('toolHammer'), t('toolWrench'), t('toolSafetyHarness'), t('toolLevel')],
    [t('formExpDemolition')]: [t('toolHammer'), t('toolCrowbar'), t('toolSaw')],
    [t('formExpConcrete')]: [t('toolTrowel'), t('toolMixer'), t('toolShovel')],
  }), [t]);

  const experienceOptions = useMemo(() => [
    t('formExpCarpenter'), t('formExpWindow'), t('formExpJointing'), t('formExpMason'),
    t('formExpEarthworks'), t('formExpOperator'), t('formExpPlasterer'), t('formExpTiler'),
    t('formExpPainter'), t('formExpElectrician'), t('formExpPlumber'), t('formExpWelder'),
    t('formExpScaffolder'), t('formExpDemolition'), t('formExpConcrete')
  ], [t]);

  const relevantTools = useMemo(() => {
    const toolSet = new Set<string>();
    formData.experience.forEach(prof => {
      const toolsForProf = professionToolsMapping[prof] || [];
      toolsForProf.forEach(tool => toolSet.add(tool));
    });
    return Array.from(toolSet).sort();
  }, [formData.experience, professionToolsMapping]);


  const handleExperienceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    const newExperience = checked
      ? [...formData.experience, value]
      : formData.experience.filter(item => item !== value);
    
    const newRelevantToolSet = new Set<string>();
    newExperience.forEach(prof => {
      const toolsForProf = professionToolsMapping[prof] || [];
      toolsForProf.forEach(tool => newRelevantToolSet.add(tool));
    });
    const newRelevantTools = Array.from(newRelevantToolSet);

    const newTools = formData.tools.filter(tool => newRelevantTools.includes(tool));
    
    setFormData(prev => ({
      ...prev,
      experience: newExperience,
      tools: newTools,
    }));
  };
  
  const handleToolChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      tools: checked ? [...prev.tools, value] : prev.tools.filter(item => item !== value),
    }));
  };
  
  const handleConsentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
     setFormData(prev => ({ ...prev, [name]: checked }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData(prev => ({ ...prev, cv: e.target.files![0] }));
    }
  };

  const generateMessageBody = () => {
    return `New Employee Registration:
-----------------------------
Full Name: ${formData.fullName}
Date of Birth: ${formData.dob}
Nationality: ${formData.nationality}
Address: ${formData.address}
Email: ${formData.email}
Phone: ${formData.phone}
BSN: ${formData.bsn || 'N/A'}
KVK: ${formData.kvk || 'N/A'}
BTW: ${formData.btw || 'N/A'}
CV: ${formData.cv ? formData.cv.name : 'Not provided'}
Experience: ${formData.experience.join(', ') || 'N/A'}
VCA: ${formData.vca || 'N/A'}
Transport: ${formData.transport || 'N/A'}
Availability: ${formData.availability}
Tools: ${formData.tools.join(', ') || 'N/A'}
Consent Given: ${formData.consent ? 'Yes' : 'No'}
    `;
  };

  const handleEmailSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const subject = `New Employee Registration: ${formData.fullName}`;
    const body = generateMessageBody();
    const mailtoLink = `mailto:info@alpha-jobs.nl?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoLink, '_blank');
    setSubmitted(true);
  };

  const handleWhatsAppSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const subject = `New Employee Registration: ${formData.fullName}`;
    const body = generateMessageBody();
    const fullMessage = `${subject}\n\n${body}`;
    const whatsappLink = `https://wa.me/31677762222?text=${encodeURIComponent(fullMessage)}`;
    window.open(whatsappLink, '_blank');
    setSubmitted(true);
  };

  const vcaOptions = t('formVcaOptions');
  const inputStyle = "mt-1 block w-full rounded-lg themed-input border-transparent shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50 transition duration-300";

  if (submitted) {
    return (
        <div className="text-center py-16 px-4 themed-card rounded-xl shadow-2xl">
            <h2 className="text-3xl font-bold text-success">{t('formSuccess')}</h2>
            <p className="mt-4 text-lg text-secondary">We've received your information and will be in touch shortly.</p>
        </div>
    );
  }

  return (
    <form className="space-y-8">
      {/* Personal & Contact Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-8">
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-secondary">{t('formFullName')}</label>
          <input type="text" name="fullName" id="fullName" required className={inputStyle} onChange={handleChange} />
        </div>
        <div>
          <label htmlFor="dob" className="block text-sm font-medium text-secondary">{t('formDob')}</label>
          <input type="date" name="dob" id="dob" required className={inputStyle} onChange={handleChange} />
        </div>
        <div>
          <label htmlFor="nationality" className="block text-sm font-medium text-secondary">{t('formNationality')}</label>
          <input type="text" name="nationality" id="nationality" required className={inputStyle} onChange={handleChange} />
        </div>
        <div>
          <label htmlFor="address" className="block text-sm font-medium text-secondary">{t('formAddress')}</label>
          <input type="text" name="address" id="address" required className={inputStyle} onChange={handleChange} />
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
          <label htmlFor="bsn" className="block text-sm font-medium text-secondary">{t('formBsn')}</label>
          <input type="text" name="bsn" id="bsn" className={inputStyle} onChange={handleChange} />
        </div>
        <div>
          <label htmlFor="kvk" className="block text-sm font-medium text-secondary">{t('formKvk')}</label>
          <input type="text" name="kvk" id="kvk" className={inputStyle} onChange={handleChange} />
        </div>
        <div>
          <label htmlFor="btw" className="block text-sm font-medium text-secondary">{t('formBtw')}</label>
          <input type="text" name="btw" id="btw" className={inputStyle} onChange={handleChange} />
        </div>
      </div>
      
      {/* CV Upload */}
      <div>
          <label htmlFor="cv" className="block text-sm font-medium text-secondary">{t('formCv')}</label>
          <input type="file" name="cv" id="cv" accept=".pdf,.doc,.docx" className="mt-1 block w-full text-sm text-secondary file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-accent-primary/20 file:text-accent-primary hover:file:bg-accent-primary/30 transition" onChange={handleFileChange} />
      </div>

      {/* Experience */}
      <div>
        <h3 className="text-sm font-medium text-secondary">{t('formExperience')}</h3>
        <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-4">
          {experienceOptions.map(exp => (
            <div key={exp} className="flex items-center">
              <input id={exp} name="experience" type="checkbox" value={exp} onChange={handleExperienceChange} checked={formData.experience.includes(exp)} className="h-4 w-4 rounded border-themed text-accent-primary focus:ring-accent-primary" />
              <label htmlFor={exp} className="ltr:ml-2 rtl:mr-2 block text-sm text-primary">{exp}</label>
            </div>
          ))}
        </div>
      </div>
      
      {/* Tools Section (Conditional) */}
      {formData.experience.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-secondary">{t('formTools')}</h3>
          <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {relevantTools.map(tool => (
              <div key={tool} className="flex items-center">
                <input id={tool} name="tools" type="checkbox" value={tool} onChange={handleToolChange} checked={formData.tools.includes(tool)} className="h-4 w-4 rounded border-themed text-accent-primary focus:ring-accent-primary" />
                <label htmlFor={tool} className="ltr:ml-2 rtl:mr-2 block text-sm text-primary">{tool}</label>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VCA, Transport, Availability */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div>
            <label htmlFor="vca" className="block text-sm font-medium text-secondary">{t('formVca')}</label>
            <select id="vca" name="vca" onChange={handleChange} className={inputStyle}>
                <option value="">Select...</option>
                <option>{vcaOptions[0]}</option>
                <option>{vcaOptions[1]}</option>
                <option>{vcaOptions[2]}</option>
            </select>
        </div>
        <div>
            <label htmlFor="transport" className="block text-sm font-medium text-secondary">{t('formTransport')}</label>
            <select id="transport" name="transport" onChange={handleChange} className={inputStyle}>
                <option value="">Select...</option>
                <option value="no">{t('formNo')}</option>
                <option value="yes">{t('formYes')}</option>
            </select>
        </div>
        <div className="md:col-span-2 lg:col-span-1">
          <label htmlFor="availability" className="block text-sm font-medium text-secondary">{t('formAvailability')}</label>
          <input type="date" name="availability" id="availability" required className={inputStyle} onChange={handleChange} />
        </div>
      </div>
      
      {/* Consent & Submit */}
      <div>
        <div className="flex items-center">
          <input id="consent" name="consent" type="checkbox" required onChange={handleConsentChange} className="h-4 w-4 rounded border-themed text-accent-primary focus:ring-accent-primary" />
          <label htmlFor="consent" className="ltr:ml-2 rtl:mr-2 block text-sm text-primary">{t('formConsent')}</label>
        </div>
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


const EmployeesPage: React.FC = () => {
    const { t } = useTranslation();
    return (
        <div className="py-16 sm:py-24 bg-page">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h1 className="text-3xl font-extrabold text-primary sm:text-4xl lg:text-5xl">
                        {t('employeesTitle')}
                    </h1>
                     <p className="mt-4 max-w-2xl mx-auto text-lg text-secondary">
                        Fill out the form below to join our network of professionals.
                    </p>
                </div>
                <div className="mt-12 themed-card p-8 sm:p-12 rounded-xl shadow-2xl glow-on-hover">
                    <EmployeeForm />
                </div>
            </div>
        </div>
    );
};

export default EmployeesPage;
