import React from 'react';

const TemplateCard = ({ template }) => {
  return (
    <div className="group bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105 h-full flex flex-col">
      <div className={`h-48 bg-gradient-to-br ${template.color} p-6 relative`}>
        <div className="absolute top-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-md">
          <div className="h-2 w-16 bg-gray-300 rounded mb-2"></div>
          <div className="h-1.5 w-24 bg-gray-200 rounded"></div>
        </div>
        <div className="absolute bottom-4 left-4 right-4 space-y-2">
          <div className={`h-16 ${template.accent} rounded-lg shadow-lg opacity-90`}></div>
          <div className="grid grid-cols-2 gap-2">
            <div className="h-12 bg-white/80 rounded"></div>
            <div className="h-12 bg-white/80 rounded"></div>
          </div>
        </div>
      </div>
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-lg font-semibold text-gray-900">{template.name}</h3>
        <p className="mt-2 text-sm text-gray-600 flex-grow">Perfect for developers who prefer a {template.name.toLowerCase()} aesthetic.</p>
        <button className="mt-4 w-full py-2 px-4 text-sm font-semibold text-indigo-600 border border-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors">
          Preview Template
        </button>
      </div>
    </div>
  );
};

export default TemplateCard;
