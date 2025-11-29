import React, { useState } from 'react';
import { User, Mail, MapPin, Edit, CheckCircle, AlertCircle, ArrowRight, Layout, Settings, Eye, GripVertical, Trash2, Plus, Save, Download, Sparkles, Code, Briefcase, Award, GraduationCap, FolderOpen, Phone } from 'lucide-react';
import FolioFrameLogo from '../components/common/FolioFrameLogo';
import PortfolioDataWizard from '../components/sections/PortfolioDataWizard/PortfolioDataWizard';
import PortfolioBuilder from '../PortfolioBuilder';

const UserDashboard = () => {
  const [currentView, setCurrentView] = useState('dashboard'); // 'dashboard', 'dataEntry', 'templateBuilder'
  const [buildMode, setBuildMode] = useState(null); // 'unified' or 'custom'
  const [selectedUnifiedTemplate, setSelectedUnifiedTemplate] = useState(1);
  const [activeSection, setActiveSection] = useState('hero');

  // Mock user data - In real app, this would come from API/database
  const [userData, setUserData] = useState({
    profile: {
      name: 'John Doe',
      email: 'john.doe@example.com',
      location: 'San Francisco, CA',
      avatar: null
    },
    dataStatus: {
      hero: true,
      about: true,
      skills: true,
      projects: false,
      experience: false,
      education: true,
      certificates: false,
      contact: true
    }
  });

  const sections = [
    { id: 'hero', name: 'Hero', icon: <Sparkles className="w-5 h-5" />, color: 'purple', required: true },
    { id: 'about', name: 'About Me', icon: <User className="w-5 h-5" />, color: 'blue', required: true },
    { id: 'skills', name: 'Skills', icon: <Code className="w-5 h-5" />, color: 'green', required: true },
    { id: 'projects', name: 'Projects', icon: <FolderOpen className="w-5 h-5" />, color: 'orange', required: false },
    { id: 'experience', name: 'Experience', icon: <Briefcase className="w-5 h-5" />, color: 'pink', required: false },
    { id: 'education', name: 'Education', icon: <GraduationCap className="w-5 h-5" />, color: 'indigo', required: false },
    { id: 'certificates', name: 'Certificates', icon: <Award className="w-5 h-5" />, color: 'yellow', required: false },
    { id: 'contact', name: 'Contact', icon: <Mail className="w-5 h-5" />, color: 'red', required: true }
  ];

  const [enabledSections, setEnabledSections] = useState(sections.map(s => s.id));
  const [sectionOrder, setSectionOrder] = useState(sections.map(s => s.id));
  const [customTemplates, setCustomTemplates] = useState(
    sections.reduce((acc, s) => ({ ...acc, [s.id]: 1 }), {})
  );

  const templates = [
    { id: 1, name: 'Gradient Split', theme: 'Dark Purple', preview: 'from-purple-900 via-slate-900 to-slate-950' },
    { id: 2, name: 'Minimalist', theme: 'Clean White', preview: 'from-blue-50 to-purple-50' },
    { id: 3, name: 'Bold Asymmetric', theme: 'Orange Pink', preview: 'from-orange-500 to-pink-500' },
    { id: 4, name: 'Glassmorphism', theme: 'Vibrant Glass', preview: 'from-indigo-500 via-purple-500 to-pink-500' },
    { id: 5, name: 'Magazine', theme: 'Editorial', preview: 'from-neutral-100 to-neutral-50' },
    { id: 6, name: 'Animated Gradient', theme: 'Dark Neon', preview: 'from-purple-950 via-slate-950 to-blue-950' },
    { id: 7, name: 'Terminal', theme: 'Code Style', preview: 'from-slate-900 to-slate-800' },
    { id: 8, name: 'Bold Typography', theme: 'Brutalist', preview: 'from-white to-slate-50' }
  ];

  const getDataCompletionPercentage = () => {
    const total = sections.filter(s => enabledSections.includes(s.id)).length;
    const completed = sections.filter(s => enabledSections.includes(s.id) && userData.dataStatus[s.id]).length;
    return Math.round((completed / total) * 100);
  };

  const isReadyForTemplateSelection = () => {
    const requiredSections = sections.filter(s => s.required && enabledSections.includes(s.id));
    return requiredSections.every(s => userData.dataStatus[s.id]);
  };

  const toggleSection = (sectionId) => {
    if (enabledSections.includes(sectionId)) {
      setEnabledSections(enabledSections.filter(id => id !== sectionId));
      setSectionOrder(sectionOrder.filter(id => id !== sectionId));
    } else {
      setEnabledSections([...enabledSections, sectionId]);
      setSectionOrder([...sectionOrder, sectionId]);
    }
  };

  const handleDragStart = (e, index) => {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', index);
  };

  const handleDrop = (e, dropIndex) => {
    e.preventDefault();
    const dragIndex = parseInt(e.dataTransfer.getData('text/html'));
    const newOrder = [...sectionOrder];
    const [removed] = newOrder.splice(dragIndex, 1);
    newOrder.splice(dropIndex, 0, removed);
    setSectionOrder(newOrder);
  };

  // Dashboard View
  const renderDashboard = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex justify-center mb-4">
            <div className="flex items-center gap-2">
              <FolioFrameLogo className="h-10 w-10" />
              <span className="text-2xl font-bold text-gray-900">FolioFrame</span>
            </div>
          </div>
            </div>
            
            <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl font-semibold transition-all shadow-lg flex items-center gap-2">
              <Eye className="w-5 h-5" />
              Preview Portfolio
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 h-24"></div>
              <div className="px-6 pb-6">
                <div className="relative -mt-12 mb-4">
                  <div className="w-24 h-24 bg-white rounded-2xl p-1 shadow-xl">
                    <div className="w-full h-full bg-gradient-to-br from-slate-200 to-slate-300 rounded-xl flex items-center justify-center">
                      {userData.profile.avatar ? (
                        <img src={userData.profile.avatar} alt="Profile" className="w-full h-full object-cover rounded-xl" />
                      ) : (
                        <User className="w-12 h-12 text-slate-500" />
                      )}
                    </div>
                  </div>
                </div>

                <h2 className="text-2xl font-bold text-slate-900 mb-1">{userData.profile.name}</h2>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-slate-600">
                    <Mail className="w-4 h-4" />
                    <span className="text-sm">{userData.profile.email}</span>
                  </div>
                  {/* <div className="flex items-center gap-2 text-slate-600">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{userData.profile.location}</span>
                  </div> */}
                </div>

                <button className="w-full px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-medium transition-all flex items-center justify-center gap-2">
                  <Edit className="w-4 h-4" />
                  Edit Profile
                </button>
              </div>
            </div>

            {/* Progress Card */}
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 mt-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Portfolio Progress</h3>
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-700">Data Completion</span>
                  <span className="text-2xl font-bold text-purple-600">{getDataCompletionPercentage()}%</span>
                </div>
                <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-purple-600 to-pink-600 transition-all duration-500"
                    style={{ width: `${getDataCompletionPercentage()}%` }}
                  ></div>
                </div>
              </div>
              <p className="text-sm text-slate-600">
                {isReadyForTemplateSelection() 
                  ? '✓ Ready to design your portfolio!' 
                  : 'Complete required sections to continue'}
              </p>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Actions */}
            <div className="grid md:grid-cols-2 gap-6">
              <button
                onClick={() => setCurrentView('dataEntry')}
                className="group p-6 bg-white hover:bg-gradient-to-br hover:from-blue-50 hover:to-purple-50 rounded-2xl shadow-lg border-2 border-slate-200 hover:border-purple-300 transition-all text-left"
              >
                <div className="w-12 h-12 bg-blue-100 group-hover:bg-blue-200 rounded-xl flex items-center justify-center mb-4 transition-colors">
                  <Edit className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Enter/Edit Data</h3>
                <p className="text-slate-600 mb-4">Add or update your portfolio information</p>
                <div className="flex items-center gap-2 text-blue-600 font-medium">
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </button>
              <button
                onClick={() => {
                  if (isReadyForTemplateSelection()) {
                    setCurrentView('templateBuilder');
                  }
                }}
                disabled={!isReadyForTemplateSelection()}
                className={`group p-6 rounded-2xl shadow-lg border-2 transition-all text-left ${
                  isReadyForTemplateSelection()
                    ? 'bg-white hover:bg-gradient-to-br hover:from-purple-50 hover:to-pink-50 border-slate-200 hover:border-purple-300'
                    : 'bg-slate-100 border-slate-200 cursor-not-allowed opacity-60'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${
                  isReadyForTemplateSelection()
                    ? 'bg-purple-100 group-hover:bg-purple-200'
                    : 'bg-slate-200'
                }`}>
                  <Layout className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Design Portfolio</h3>
                <p className="text-slate-600 mb-4">
                  {isReadyForTemplateSelection() 
                    ? 'Choose templates and customize design'
                    : 'Complete required sections first'}
                </p>
                {isReadyForTemplateSelection() && (
                  <div className="flex items-center gap-2 text-purple-600 font-medium">
                    <span>Start Designing</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}
              </button>
            </div>

            {/* Sections Status */}
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
              <h3 className="text-xl font-bold text-slate-900 mb-6">Section Status</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {sections.map(section => {
                  const isComplete = userData.dataStatus[section.id];
                  return (
                    <div
                      key={section.id}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        isComplete
                          ? 'bg-green-50 border-green-200'
                          : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            isComplete ? 'bg-green-100 text-green-600' : 'bg-slate-200 text-slate-500'
                          }`}>
                            {section.icon}
                          </div>
                          <div>
                            <h4 className="font-bold text-slate-900 flex items-center gap-2">
                              {section.name}
                              {section.required && (
                                <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-semibold">
                                  Required
                                </span>
                              )}
                            </h4>
                            <p className="text-xs text-slate-600">
                              {isComplete ? 'Completed' : 'Not started'}
                            </p>
                          </div>
                        </div>
                        {isComplete ? (
                          <CheckCircle className="w-6 h-6 text-green-600" />
                        ) : (
                          <AlertCircle className="w-6 h-6 text-slate-400" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
  // Main Render
  return (
    <>
      {currentView === 'dashboard' && renderDashboard()}
      {currentView === 'dataEntry' && <PortfolioDataWizard/>}
      {currentView === 'templateBuilder' && <PortfolioBuilder/>}
    </>
  );
};

export default UserDashboard;