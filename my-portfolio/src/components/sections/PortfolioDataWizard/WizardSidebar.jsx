import React from 'react';
import { CheckCircle } from 'lucide-react';

const WizardSidebar = ({ steps, currentStep, setCurrentStep }) => {
  return (
    <div className="w-full md:w-1/3 bg-gradient-to-b from-gray-50 to-gray-100 p-8 border-b md:border-b-0 md:border-r border-gray-200">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Create Your Portfolio</h2>
      <p className="text-gray-500 text-sm mb-8">Follow the steps to build your professional profile.</p>
      <nav className="space-y-2">
        {steps.map((step, index) => {
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;
          const Icon = step.icon;
          return (
            <button
              key={step.id}
              onClick={() => isCompleted && setCurrentStep(index)}
              disabled={!isCompleted}
              className={`w-full flex items-center p-3 rounded-lg text-left transition-all duration-200 ${
                isActive
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30'
                  : isCompleted
                  ? 'bg-white text-gray-700 hover:bg-gray-200'
                  : 'bg-transparent text-gray-400 cursor-not-allowed'
              }`}
            >
              <div className={`flex items-center justify-center w-8 h-8 rounded-full mr-4 flex-shrink-0 ${
                isActive ? 'bg-white/20' : isCompleted ? 'bg-green-100 text-green-600' : 'bg-gray-200'
              }`}>
                {isCompleted && !isActive ? <CheckCircle className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
              </div>
              <span className="font-semibold">{step.name}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default WizardSidebar;