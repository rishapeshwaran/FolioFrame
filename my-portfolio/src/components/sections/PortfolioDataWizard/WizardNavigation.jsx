import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const WizardNavigation = ({ currentStep, totalSteps, prevStep, nextStep }) => {
  return (
    <div className="mt-8 pt-6 border-t border-gray-200 flex justify-between items-center">
      <button
        onClick={prevStep}
        disabled={currentStep === 0}
        className="px-5 py-3 bg-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center gap-2"
      >
        <ChevronLeft className="w-5 h-5" />
        Back
      </button>
      <button
        onClick={nextStep}
        className="px-5 py-3 bg-purple-600 text-white font-semibold rounded-xl hover:bg-purple-700 disabled:opacity-50 transition-all duration-200 flex items-center gap-2 shadow-lg shadow-purple-500/20 hover:shadow-xl"
      >
        {currentStep === totalSteps - 1 ? 'Finish' : 'Next Step'}
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
};

export default WizardNavigation;