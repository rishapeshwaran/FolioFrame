import React, { useState, useRef } from 'react';
import { defaultUserData, availableSections, sectionTemplates } from '../data/portfolioData';
import { FolderOpen, Settings } from 'lucide-react';

import EditorHeader from '../components/EditorHeader';
import EditorSidebar from '../components/EditorSidebar';
import SectionWrapper from '../components/SectionWrapper';

const EditorPage = () => {
  const [currentSections, setCurrentSections] = useState([
    { id: 'hero', template: 'hero-centered' },
    { id: 'about', template: 'about-card' },
    { id: 'skills', template: 'skills-grid' },
    { id: 'projects', template: 'projects-cards' },
  ]);
  const [userData] = useState(defaultUserData);
  const [mode, setMode] = useState('edit'); // 'edit' or 'preview'
  const [selectedSection, setSelectedSection] = useState(null);
  
  // Refs for drag and drop
  const draggedItem = useRef(null);
  const dragOverItem = useRef(null);

  const handleDragStart = (e, index) => {
    draggedItem.current = index;
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    dragOverItem.current = index;
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const newSections = [...currentSections];
    const draggedItemContent = newSections.splice(draggedItem.current, 1)[0];
    newSections.splice(dragOverItem.current, 0, draggedItemContent);
    
    draggedItem.current = null;
    dragOverItem.current = null;
    
    setCurrentSections(newSections);
  };

  const addSection = (sectionId) => {
    const defaultTemplate = sectionTemplates[sectionId][0].id;
    setCurrentSections([...currentSections, { id: sectionId, template: defaultTemplate }]);
  };

  const removeSection = (index) => {
    setCurrentSections(currentSections.filter((_, i) => i !== index));
  };

  const changeTemplate = (sectionIndex, templateId) => {
    const newSections = [...currentSections];
    newSections[sectionIndex].template = templateId;
    setCurrentSections(newSections);
  };

  const availableToAdd = availableSections.filter(
    (section) => !currentSections.some((s) => s.id === section.id)
  );

  return (
    <div className="min-h-screen bg-gray-100">
      <EditorHeader mode={mode} setMode={setMode} />

      <div className="flex">
        {mode === 'edit' && (
          <EditorSidebar
            availableToAdd={availableToAdd}
            addSection={addSection}
            selectedSection={selectedSection}
            setSelectedSection={setSelectedSection}
            sectionTemplates={sectionTemplates}
            changeTemplate={changeTemplate}
          />
        )}

        <div className="flex-1">
          <div className={mode === 'preview' ? '' : 'p-6'}>
            <div className="space-y-0">
              {currentSections.map((section, index) => (
                <SectionWrapper
                  key={`${section.id}-${index}`}
                  section={section}
                  index={index}
                  userData={userData}
                  mode={mode}
                  handleDragStart={handleDragStart}
                  handleDragOver={handleDragOver}
                  handleDrop={handleDrop}
                  setSelectedSection={setSelectedSection}
                  removeSection={removeSection}
                />
              ))}

              {currentSections.length === 0 && mode === 'edit' && (
                <div className="text-center py-20">
                  <FolderOpen size={48} className="mx-auto mb-4 text-gray-400" />
                  <h3 className="text-xl font-medium">No sections added</h3>
                  <p>Add sections from the sidebar to build your portfolio.</p>
                </div>
              )}

              {mode === 'preview' && (
                <footer className="bg-gray-900 text-white py-8">
                  <div className="max-w-6xl mx-auto px-4 text-center">
                    <p>© 2025 {userData.personal.fullName}. All rights reserved.</p>
                  </div>
                </footer>
              )}
            </div>
          </div>
        </div>
      </div>

      {mode === 'preview' && (
        <button
          onClick={() => setMode('edit')}
          className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 z-50"
        >
          <Settings size={24} />
        </button>
      )}
    </div>
  );
};

export default EditorPage;