import React from 'react';
import { ArrowLeft } from 'lucide-react';

const PortfolioRenderPage = ({ portfolioConfig, allSections, onGoBack }) => {
    // 1. Sort the configuration array based on the 'order' property
    const sortedSections = [...portfolioConfig].sort((a, b) => a.order - b.order);

    return (
        <div className="bg-white">
            <button 
                onClick={onGoBack} 
                className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-full font-semibold shadow-lg hover:bg-slate-700 transition-transform hover:scale-105"
            >
                <ArrowLeft className="w-5 h-5" />
                Back to Editor
            </button>

            <main>
                {/* 2. Map over the newly sorted array */}
                {sortedSections.map(config => {
                    const { section_id, template } = config;

                    // 3. Find the full section details (like the component) using the section_id
                    const section = allSections.find(s => s.id === section_id);
                    const SectionComponent = section?.component;

                    if (!SectionComponent) {
                        return (
                            <div key={section_id} className="min-h-screen flex items-center justify-center bg-slate-100 text-center p-4">
                                <div>
                                    <h2 className="text-2xl font-bold text-slate-700">Missing Component</h2>
                                    <p className="text-slate-500">The component for the "{section?.name}" section could not be found.</p>
                                </div>
                            </div>
                        );
                    }
                    
                    return (
                        <div key={section_id}>
                            <SectionComponent activeTemplate={template} />
                        </div>
                    );
                })}
            </main>
        </div>
    );
};

export default PortfolioRenderPage;