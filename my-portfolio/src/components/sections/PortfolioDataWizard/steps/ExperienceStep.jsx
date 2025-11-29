import React from 'react';
import { Briefcase, Plus, Trash2, X } from 'lucide-react';

const ExperienceStep = ({ data, setData }) => {
    const { experience } = data;

    const addExperience = () => {
        setData(prev => ({
            ...prev,
            experience: [...prev.experience, {
                role: '', company: '', startDate: '', endDate: '', current: false,
                type: 'Full-time', location: '', description: '', contributions: [''], technologies: ['']
            }]
        }));
    };
    
    const removeExperience = (index) => {
        setData(prev => ({ ...prev, experience: prev.experience.filter((_, i) => i !== index) }));
    };

    const updateExperience = (index, field, value) => {
        const newExperience = [...experience];
        newExperience[index][field] = value;
        if (field === 'current' && value) {
            newExperience[index]['endDate'] = 'Present';
        }
        setData(prev => ({ ...prev, experience: newExperience }));
    };

    const addDetail = (expIndex, type) => {
        const newExperience = [...experience];
        newExperience[expIndex][type].push('');
        setData(prev => ({ ...prev, experience: newExperience }));
    };
    
    const updateDetail = (expIndex, type, detailIndex, value) => {
        const newExperience = [...experience];
        newExperience[expIndex][type][detailIndex] = value;
        setData(prev => ({ ...prev, experience: newExperience }));
    };

    const removeDetail = (expIndex, type, detailIndex) => {
        const newExperience = [...experience];
        newExperience[expIndex][type] = newExperience[expIndex][type].filter((_, i) => i !== detailIndex);
        setData(prev => ({ ...prev, experience: newExperience }));
    };

    return (
        <div className="space-y-6 animate-fadeIn">
            <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-6 rounded-2xl">
                <h3 className="text-lg font-bold text-pink-900 mb-2">Work Experience</h3>
                <p className="text-pink-700 text-sm">Share your professional journey and achievements.</p>
            </div>
            <div className="flex items-center justify-between">
                <h4 className="text-lg font-semibold text-gray-800">Experience History</h4>
                <button onClick={addExperience} className="px-4 py-2 bg-pink-600 hover:bg-pink-700 text-white rounded-lg flex items-center gap-2">
                    <Plus className="w-4 h-4" /> Add Experience
                </button>
            </div>

            {experience.map((exp, index) => (
                <div key={index} className="p-6 bg-gradient-to-br from-white to-pink-50 rounded-2xl border-2 border-pink-200 animate-slideIn">
                    <div className="flex items-center justify-between mb-4">
                        <h5 className="font-bold text-gray-800">Experience {index + 1}</h5>
                        <button onClick={() => removeExperience(index)} className="p-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                        {/* Fields for role, company, dates etc. */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Role / Title</label>
                            <input type="text" value={exp.role} onChange={(e) => updateExperience(index, 'role', e.target.value)} className="w-full px-3 py-2 border-2 rounded-lg focus:border-pink-500" placeholder="Software Engineer" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Company</label>
                            <input type="text" value={exp.company} onChange={(e) => updateExperience(index, 'company', e.target.value)} className="w-full px-3 py-2 border-2 rounded-lg focus:border-pink-500" placeholder="Tech Inc." />
                        </div>
                        {/* Contributions & Technologies */}
                         <div className="md:col-span-2 space-y-2">
                             <label className="block text-sm font-medium text-gray-700">Key Contributions</label>
                             {exp.contributions.map((item, detailIndex) => (
                                 <div key={detailIndex} className="flex items-center gap-2">
                                     <input type="text" value={item} onChange={(e) => updateDetail(index, 'contributions', detailIndex, e.target.value)} className="flex-1 px-3 py-2 text-sm border-2 rounded-lg focus:border-pink-500" placeholder="e.g., Developed a new feature..." />
                                     <button onClick={() => removeDetail(index, 'contributions', detailIndex)} className="p-2 hover:bg-red-50 text-red-500 rounded-lg"><X className="w-4 h-4" /></button>
                                 </div>
                             ))}
                             <button onClick={() => addDetail(index, 'contributions')} className="text-sm text-pink-600 hover:text-pink-700 font-medium flex items-center gap-1.5 py-1"><Plus className="w-3 h-3" />Add Contribution</button>
                         </div>
                    </div>
                </div>
            ))}
            {experience.length === 0 && (
                <div className="text-center py-12 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-300">
                    <Briefcase className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-500">No experience added yet.</p>
                </div>
            )}
        </div>
    );
};

export default ExperienceStep;