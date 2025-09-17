
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/Header';
import Footer from './components/Footer';
import ThemeSwitcher from './components/ThemeSwitcher';
import HomePage from './pages/HomePage';
import EmployeesPage from './pages/EmployeesPage';
import EmployersPage from './pages/EmployersPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <HashRouter>
          <div className="flex flex-col min-h-screen bg-page text-primary">
            <Header />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/employees" element={<EmployeesPage />} />
                <Route path="/employers" element={<EmployersPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
              </Routes>
            </main>
            <Footer />
            <ThemeSwitcher />
          </div>
        </HashRouter>
      </ThemeProvider>
    </LanguageProvider>
  );
}

export default App;
