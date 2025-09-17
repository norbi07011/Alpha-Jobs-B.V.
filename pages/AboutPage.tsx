
import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from '../hooks/useTranslation';

const TeamMember: React.FC<{ name: string; role: string; imageUrl: string; }> = ({ name, role, imageUrl }) => {
  return (
    <div className="text-center themed-card p-6 rounded-xl shadow-lg transform hover:-translate-y-2 transition-all duration-300 glow-on-hover">
      <img className="mx-auto h-32 w-32 rounded-full object-cover shadow-md" src={imageUrl} alt={name} />
      <h3 className="mt-6 text-lg font-medium text-primary">{name}</h3>
      <p className="text-link font-semibold">{role}</p>
    </div>
  );
};

const AboutPage: React.FC = () => {
  const { t } = useTranslation();
  const values = t('valuesList');

  return (
    <div className="bg-page">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-800 to-blue-900 text-white text-center py-20 sm:py-24 lg:py-32">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">{t('aboutTitle')}</h1>
        <p className="mt-6 max-w-3xl mx-auto text-xl text-blue-200">{t('aboutText')}</p>
      </div>

      {/* Mission and Values */}
      <div className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="themed-card p-8 sm:p-12 rounded-xl shadow-2xl glow-on-hover">
            <h2 className="text-3xl font-extrabold text-primary">{t('missionTitle')}</h2>
            <p className="mt-4 text-lg text-secondary">{t('missionText')}</p>
            <h2 className="mt-12 text-3xl font-extrabold text-primary">{t('historyTitle')}</h2>
            <p className="mt-4 text-lg text-secondary">{t('historyText')}</p>
          </div>
          <div className="themed-card p-8 sm:p-12 rounded-xl shadow-2xl glow-on-hover">
            <h2 className="text-3xl font-extrabold text-primary">{t('valuesTitle')}</h2>
            <ul className="mt-6 space-y-5">
              {values.map((value: string) => (
                <li key={value} className="flex items-start">
                  <div className="flex-shrink-0">
                    <svg className="h-7 w-7 text-accent-secondary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="ltr:ml-3 rtl:mr-3 text-lg font-medium text-secondary">{value}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="bg-page py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-primary sm:text-4xl">{t('teamTitle')}</h2>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            <TeamMember name="John Doe" role="CEO" imageUrl="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1887&auto=format&fit=crop" />
            <TeamMember name="Jane Smith" role="Recruitment Lead" imageUrl="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1888&auto=format&fit=crop" />
            <TeamMember name="Peter Jones" role="Operations Manager" imageUrl="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1932&auto=format&fit=crop" />
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500">
        <div className="max-w-3xl mx-auto text-center py-16 px-4 sm:py-20 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                <span className="block">{t('ctaRegister')}</span>
            </h2>
            <div className="mt-8 flex justify-center flex-wrap gap-4">
                <Link to="/employees" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-orange-600 bg-white hover:bg-orange-50 shadow-lg transform hover:scale-105 transition-transform duration-300">
                    {t('heroBtnEmployees')}
                </Link>
                <Link to="/employers" className="inline-flex items-center justify-center px-6 py-3 border border-white text-base font-medium rounded-md text-white bg-transparent hover:bg-white hover:text-orange-600 shadow-lg transform hover:scale-105 transition-transform duration-300">
                    {t('heroBtnEmployers')}
                </Link>
            </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
