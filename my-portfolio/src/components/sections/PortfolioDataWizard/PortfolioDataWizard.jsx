import React, { useState } from 'react';
import { User, Briefcase, Code, FolderOpen, GraduationCap, Award, Mail } from 'lucide-react';

// Import Step Components
import HeroStep from './steps/HeroStep';
import AboutStep from './steps/AboutStep';
import SkillsStep from './steps/SkillsStep';
import ProjectsStep from './steps/ProjectsStep';
import ExperienceStep from './steps/ExperienceStep';
import EducationStep from './steps/EducationStep';
import CertificatesStep from './steps/CertificatesStep';
import ContactStep from './steps/ContactStep';

// Import UI Components
import WizardSidebar from './WizardSidebar';
import WizardNavigation from './WizardNavigation';

const PortfolioDataWizard = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [portfolioData, setPortfolioData] = useState({
    hero: { fullName: '', tagline: '', intro: '', photoUrl: '' },
    about: { shortIntro: '', passion: '', qualities: [], resumeUrl: '' },
    skills: { categories: [] },
    projects: [],
    experience: [],
    education: [],
    certificates: [],
    contact: { email: '', phone: '', location: '', linkedin: '', github: '', twitter: '', instagram: '' }
  });

  const steps = [
    { id: 'hero', name: 'Hero', icon: User, component: HeroStep },
    { id: 'about', name: 'About', icon: User, component: AboutStep },
    { id: 'skills', name: 'Skills', icon: Code, component: SkillsStep },
    { id: 'projects', name: 'Projects', icon: FolderOpen, component: ProjectsStep },
    { id: 'experience', name: 'Experience', icon: Briefcase, component: ExperienceStep },
    { id: 'education', name: 'Education', icon: GraduationCap, component: EducationStep },
    { id: 'certificates', name: 'Certificates', icon: Award, component: CertificatesStep },
    { id: 'contact', name: 'Contact', icon: Mail, component: ContactStep }
  ];

  // --- LOGIC AND HANDLERS (Unchanged) ---
  const validateStep = () => {
    const newErrors = {};
    const stepId = steps[currentStep].id;
    switch(stepId) {
      case 'hero':
        if (!portfolioData.hero.fullName.trim()) newErrors.fullName = 'Full name is required';
        if (!portfolioData.hero.tagline.trim()) newErrors.tagline = 'Tagline is required';
        if (!portfolioData.hero.intro.trim()) newErrors.intro = 'Introduction is required';
        break;
      case 'about':
        if (!portfolioData.about.shortIntro.trim()) newErrors.shortIntro = 'Short introduction is required';
        break;
      case 'contact':
        if (!portfolioData.contact.email.trim()) {
          newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(portfolioData.contact.email)) {
          newErrors.email = 'Invalid email format';
        }
        break;
      default: break;
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep()) {
      if (currentStep < steps.length - 1) {
        setCurrentStep(currentStep + 1);
        setErrors({});
      } else {
        console.log('Portfolio Data:', portfolioData);
        alert('Finished! Check console for portfolio data.');
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setErrors({});
    }
  };

  const handlers = {
    updateData: (section, field, value) => {
      setPortfolioData(prev => ({
        ...prev,
        [section]: { ...prev[section], [field]: value }
      }));
      if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
    },
    updateArrayItem: (section, index, field, value) => {
      setPortfolioData(prev => ({
        ...prev,
        [section]: prev[section].map((item, i) => i === index ? { ...item, [field]: value } : item)
      }));
    },
    addArrayItem: (section, template) => {
      setPortfolioData(prev => ({ ...prev, [section]: [...prev[section], template] }));
    },
    removeArrayItem: (section, index) => {
      setPortfolioData(prev => ({ ...prev, [section]: prev[section].filter((_, i) => i !== index) }));
    },
    // You can pass the whole setPortfolioData function for more complex state updates in children
    setData: setPortfolioData,
  };
  
  const ActiveStepComponent = steps[currentStep].component;

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 sm:p-6">

      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        <WizardSidebar steps={steps} currentStep={currentStep} setCurrentStep={setCurrentStep} />
        
        <div className="w-full md:w-2/3 p-6 sm:p-8 md:p-10 flex flex-col">
          <div className="flex-grow overflow-y-auto pr-2 -mr-2">
            <ActiveStepComponent 
              data={portfolioData} 
              errors={errors} 
              {...handlers} 
            />
          </div>
          <WizardNavigation 
            currentStep={currentStep} 
            totalSteps={steps.length} 
            prevStep={prevStep} 
            nextStep={nextStep} 
          />
        </div>
      </div>
    </div>
  );
};

export default PortfolioDataWizard;