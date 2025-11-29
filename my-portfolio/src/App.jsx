import React, { useState } from 'react';
import { defaultUserData } from './data/portfolioData';
import HeroDemo from './components/sections/hero/hero_page';
import ProjectsDemo from './components/sections/projects/project_page';
import SkillsDemo from './components/sections/skills/skills_page';
import EducationDemo from './components/sections/education/education_page';
import ExperienceDemo from './components/sections/experience/experience_page';
import CertificatesDemo from './components/sections/certifacations/certification_page';
import ContactDemo from './components/sections/contact/contact_page';
import AboutDemo from './components/sections/about/about_page';
import PortfolioBuilder from './PortfolioBuilder';
// import PortfolioDataWizard from './components/sections/input/user_input';
import PortfolioDataWizard from './components/sections/PortfolioDataWizard/PortfolioDataWizard';
import FolioFrameLandingPage from './pages/FolioFrameLandingPage';
import UserDashboard from './pages/UserDashboard';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
function App() {
    const [activeTemplate, setActiveTemplate] = useState(1);

    return (
    <Router>
      <Routes>
        {/* Define your routes */}
        <Route path="/" element={<FolioFrameLandingPage />} />
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/userdata" element={<PortfolioDataWizard />} />
        <Route path="/builder" element={<PortfolioBuilder />} />

      </Routes>
    </Router>
  );

  // return (
  //   <div>
  //     {/* <EditorPage /> */}
  //     {/* <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-white rounded-full shadow-lg border border-slate-200 p-1 flex gap-1 overflow-x-auto max-w-[95vw]">
  //       {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
  //         <button
  //           key={num}
  //           onClick={() => setActiveTemplate(num)}
  //           className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
  //             activeTemplate === num ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
  //           }`}
  //         >
  //           Style {num}
  //         </button>
  //       ))}
  //     </div> */}

  //       {/* <HeroDemo activeTemplate={activeTemplate}></HeroDemo>
  //      <AboutDemo activeTemplate={activeTemplate}></AboutDemo>
  //      <ProjectsDemo activeTemplate={activeTemplate}></ProjectsDemo>
  //      <SkillsDemo activeTemplate={activeTemplate}></SkillsDemo>
  //      <ExperienceDemo activeTemplate={activeTemplate}></ExperienceDemo>
  //      <EducationDemo activeTemplate={activeTemplate}></EducationDemo>
  //      <CertificatesDemo activeTemplate={activeTemplate}></CertificatesDemo>
  //      <ContactDemo activeTemplate={activeTemplate}></ContactDemo>  */}
  //      {/* <PortfolioBuilder></PortfolioBuilder> */}

  //      {/* <PortfolioDataWizard></PortfolioDataWizard> */}
  //      {/* <PortfolioDataWizard></PortfolioDataWizard> */}
  //      {/* <FolioFrameLandingPage></FolioFrameLandingPage> */}

       
  //      {/* <UserDashboard></UserDashboard> */}
  //   </div>
  // );
}

export default App;