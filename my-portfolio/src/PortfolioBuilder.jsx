import React, { useState } from 'react';
import { Eye, Settings, Layout, GripVertical, Check, Palette, Save, Download, ArrowLeft, X, Plus } from 'lucide-react';

// Import Section Demo Components
import HeroDemo from './components/sections/hero/hero_page';
import AboutDemo from './components/sections/about/about_page';
import ProjectsDemo from './components/sections/projects/project_page';
import SkillsDemo from './components/sections/skills/skills_page';
import ContactDemo from './components/sections/contact/contact_page';
import ExperienceDemo from './components/sections/experience/experience_page';
import EducationDemo from './components/sections/education/education_page';
import CertificatesDemo from './components/sections/certifacations/certification_page';

// Import the Render Page
import PortfolioRenderPage from './PortfolioRenderPage';

// --- MAIN CONTROLLER COMPONENT ---
const PortfolioBuilder = () => {
    // Page state: 'selection', 'builder', 'render'
    const [page, setPage] = useState('selection');
    const [buildMode, setBuildMode] = useState('unified');
    
    // State for templates and sections
    const [unifiedTemplate, setUnifiedTemplate] = useState(1);
    const [customTemplates, setCustomTemplates] = useState({});
    const [sectionOrder, setSectionOrder] = useState([]);
    
    // Modal State
    const [isAddSectionModalOpen, setIsAddSectionModalOpen] = useState(false);
    const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);
    const [editingSectionId, setEditingSectionId] = useState(null);

    const allSections = [
        { id: 'hero', name: 'Hero', icon: '🚀', component: HeroDemo },
        { id: 'about', name: 'About Me', icon: '👤', component: AboutDemo },
        { id: 'skills', name: 'Skills', icon: '⚡', component: SkillsDemo },
        { id: 'projects', name: 'Projects', icon: '💼', component: ProjectsDemo },
        { id: 'experience', name: 'Experience', icon: '🎯', component: ExperienceDemo },
        { id: 'education', name: 'Education', icon: '🎓', component: EducationDemo },
        { id: 'certificates', name: 'Certificates', icon: '🏆', component: CertificatesDemo },
        { id: 'contact', name: 'Contact', icon: '📧', component: ContactDemo }
    ];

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

    // --- HANDLERS ---
    const handleModeSelect = (mode) => {
        setBuildMode(mode);
        if (mode === 'unified') {
            setSectionOrder(allSections.map(s => s.id));
        } else {
            const defaultSections = ['hero', 'about', 'projects', 'contact'];
            setSectionOrder(defaultSections);
            const initialCustomTemplates = {};
            allSections.forEach(s => { initialCustomTemplates[s.id] = 1; });
            setCustomTemplates(initialCustomTemplates);
        }
        setPage('builder');
    };

    const addSection = (sectionId) => {
        if (!sectionOrder.includes(sectionId)) setSectionOrder(prev => [...prev, sectionId]);
        setIsAddSectionModalOpen(false);
    };

    const removeSection = (sectionId) => setSectionOrder(prev => prev.filter(id => id !== sectionId));

    const handleDragStart = (e, index) => e.dataTransfer.setData('draggedIndex', index);
    const handleDragOver = (e) => e.preventDefault();
    const handleDrop = (e, dropIndex) => {
        const dragIndex = parseInt(e.dataTransfer.getData('draggedIndex'));
        const newOrder = [...sectionOrder];
        const [removed] = newOrder.splice(dragIndex, 1);
        newOrder.splice(dropIndex, 0, removed);
        setSectionOrder(newOrder);
    };

    const openTemplateModal = (sectionId) => {
        setEditingSectionId(sectionId);
        setIsTemplateModalOpen(true);
    };

    const selectCustomTemplate = (templateId) => {
        setCustomTemplates(prev => ({ ...prev, [editingSectionId]: templateId }));
        setIsTemplateModalOpen(false);
    };


    // --- RENDER LOGIC ---

    if (page === 'selection') {
        return <SelectionScreen onModeSelect={handleModeSelect} />;
    }

    if (page === 'render') {
        const portfolioConfig = sectionOrder.map((sectionId, index) => {
            const templateId = buildMode === 'unified' 
                ? unifiedTemplate 
                : customTemplates[sectionId] || 1;
            return { order: index, section_id: sectionId, template: templateId };
        });

        return (
            <PortfolioRenderPage
                portfolioConfig={portfolioConfig}
                allSections={allSections}
                onGoBack={() => setPage('builder')}
            />
        );
    }

    // --- BUILDER UI ---
    return (
        <div className="min-h-screen bg-slate-100 p-4 sm:p-8">
            <div className="max-w-7xl mx-auto">
                <header className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
                    <button onClick={() => setPage('selection')} className="flex items-center gap-2 text-slate-600 font-medium hover:text-purple-600 transition-colors">
                        <ArrowLeft className="w-5 h-5" /> Back to Build Mode
                    </button>
                    <div className="flex gap-3">
                         <button onClick={() => setPage('render')} className="px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 rounded-lg font-medium transition-all flex items-center gap-2 border border-slate-300">
                            <Eye className="w-4 h-4" /> Preview
                        </button>
                        <button className="px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-all flex items-center gap-2 shadow-lg shadow-purple-500/30">
                            <Download className="w-4 h-4" /> Export
                        </button>
                    </div>
                </header>

                <div className="grid lg:grid-cols-2 gap-8 items-start">
                    {/* Left Column: Controls */}
                    <div className="bg-white rounded-2xl shadow-lg p-6 space-y-8">
                        {buildMode === 'unified' && (
                            <div>
                                <h2 className="text-xl font-bold mb-4">Select Your Template</h2>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                    {templates.map(t => (
                                        <button key={t.id} onClick={() => setUnifiedTemplate(t.id)} className={`relative p-2 rounded-lg border-2 ${unifiedTemplate === t.id ? 'border-purple-500' : 'border-transparent'}`}>
                                            {unifiedTemplate === t.id && <div className="absolute top-1 right-1 w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center"><Check className="w-3 h-3 text-white" /></div>}
                                            <div className={`h-20 bg-gradient-to-br ${t.preview} rounded-md`}></div>
                                            <p className="text-sm font-semibold mt-2 text-slate-700">{t.name}</p>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                        <div>
                            <div className="flex justify-between items-center mb-4">
                               <h2 className="text-xl font-bold">Arrange Sections</h2>
                               <button onClick={() => setIsAddSectionModalOpen(true)} className="flex items-center gap-1 text-sm font-semibold text-purple-600 hover:text-purple-800">
                                   <Plus className="w-4 h-4" /> Add Section
                               </button>
                            </div>
                            <div className="space-y-3">
                                {sectionOrder.map((sectionId, index) => {
                                    const section = allSections.find(s => s.id === sectionId);
                                    if (!section) return null;
                                    return (
                                        <div 
                                            key={sectionId} draggable onDragStart={(e) => handleDragStart(e, index)}
                                            onDragOver={handleDragOver} onDrop={(e) => handleDrop(e, index)}
                                            className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-move"
                                        >
                                            <GripVertical className="w-5 h-5 text-slate-400" />
                                            <span className="text-2xl">{section.icon}</span>
                                            <span className="font-bold text-slate-800 flex-grow">{section.name}</span>
                                            {buildMode === 'custom' && (
                                                <button onClick={() => openTemplateModal(sectionId)} className="px-3 py-1 bg-white hover:bg-slate-100 text-purple-700 rounded-md font-medium text-sm border border-slate-300">
                                                    T{customTemplates[sectionId] || 1}
                                                </button>
                                            )}
                                            <button onClick={() => removeSection(sectionId)} className="p-2 text-slate-400 hover:text-red-500"><X className="w-4 h-4" /></button>
                                        </div>
                                    );
                                })}
                                {sectionOrder.length === 0 && <p className="text-center text-slate-500 p-4">Add sections to get started!</p>}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Live Preview */}
                    <div className="bg-white rounded-2xl shadow-lg p-1 sticky top-8 h-[calc(100vh-6rem)] overflow-y-auto">
                        <div className="bg-slate-100 rounded-lg ring-1 ring-slate-200 overflow-hidden">
                            {sectionOrder.map(sectionId => {
                                const section = allSections.find(s => s.id === sectionId);
                                const templateId = buildMode === 'unified' ? unifiedTemplate : customTemplates[sectionId];
                                const SectionComponent = section?.component;
                                if (!SectionComponent) return null;
                                return (
                                    <div key={sectionId} className="w-full aspect-video overflow-hidden relative">
                                        <div className="w-[200%] h-[200%] transform scale-[0.5] origin-top-left">
                                             <SectionComponent activeTemplate={templateId} />
                                        </div>
                                    </div>
                                );
                            })}
                            {sectionOrder.length === 0 && <div className="h-[50vh] flex items-center justify-center"><p className="text-center text-slate-500 p-8">Your portfolio preview will appear here.</p></div>}
                        </div>
                    </div>
                </div>
            </div>

            {/* Modals */}
            {isAddSectionModalOpen && (
                <Modal onClose={() => setIsAddSectionModalOpen(false)} title="Add a Section">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {allSections.filter(s => !sectionOrder.includes(s.id)).map(section => (
                            <button key={section.id} onClick={() => addSection(section.id)} className="p-4 rounded-lg text-center bg-slate-50 hover:bg-purple-50 hover:border-purple-500 border-2 border-transparent transition-all">
                                <span className="text-4xl">{section.icon}</span>
                                <p className="font-semibold text-slate-800 mt-2 text-sm">{section.name}</p>
                            </button>
                        ))}
                    </div>
                </Modal>
            )}
            {isTemplateModalOpen && (
                <Modal onClose={() => setIsTemplateModalOpen(false)} title={`Select Template for "${allSections.find(s => s.id === editingSectionId)?.name}"`}>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {templates.map(t => (
                            <button key={t.id} onClick={() => selectCustomTemplate(t.id)} className={`relative p-2 rounded-lg border-2 ${customTemplates[editingSectionId] === t.id ? 'border-purple-500' : 'border-transparent'}`}>
                                {customTemplates[editingSectionId] === t.id && <div className="absolute top-1 right-1 w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center"><Check className="w-3 h-3 text-white" /></div>}
                                <div className={`h-24 bg-gradient-to-br ${t.preview} rounded-md`}></div>
                                <p className="text-sm font-semibold mt-2 text-slate-700">{t.name}</p>
                            </button>
                        ))}
                    </div>
                </Modal>
            )}
        </div>
    );
};

const SelectionScreen = ({ onModeSelect }) => (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-8">
        <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900">How do you want to build?</h1>
            <p className="text-slate-600 mt-4 text-lg max-w-2xl">Choose a path to get started. You can always change your mind.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl w-full">
            <button onClick={() => onModeSelect('unified')} className="group p-8 bg-white rounded-2xl border-2 border-slate-200 hover:border-purple-500 hover:shadow-2xl transition-all text-left">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-purple-500/30">
                    <Layout className="w-8 h-8 text-white"/>
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Single Template</h2>
                <p className="text-slate-600">The quickest way. Pick one stunning design and apply it consistently across all your portfolio sections.</p>
            </button>
            <button onClick={() => onModeSelect('custom')} className="group p-8 bg-white rounded-2xl border-2 border-slate-200 hover:border-orange-500 hover:shadow-2xl transition-all text-left">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-pink-500 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-orange-500/30">
                    <Settings className="w-8 h-8 text-white"/>
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Mix & Match</h2>
                <p className="text-slate-600">For the creatives. Select the sections you want and choose a unique template for each one.</p>
            </button>
        </div>
    </div>
);

const Modal = ({ children, onClose, title }) => (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col">
            <div className="p-6 flex justify-between items-center border-b">
                <h3 className="text-xl font-bold">{title}</h3>
                <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-800"><X /></button>
            </div>
            <div className="p-6 overflow-y-auto">{children}</div>
        </div>
    </div>
);

export default PortfolioBuilder;