import React from 'react';
import { GraduationCap, Plus, Trash2, AlertCircle } from 'lucide-react';

const EducationStep = ({ data, errors, addArrayItem, removeArrayItem, updateArrayItem }) => {
    const education = data?.education || [];

    const addNewEducation = () => {
        addArrayItem('education', {
            institution: '',
            degree: '',
            place: '',
            status: 'Completed', // Default value
            description: '',
            achievements: []
        });
    };

    // Handlers for achievements
    const addAchievement = (eduIndex) => {
        const newAchievements = [...(education[eduIndex].achievements || []), ''];
        updateArrayItem('education', eduIndex, 'achievements', newAchievements);
    };

    const updateAchievement = (eduIndex, achievementIndex, value) => {
        const newAchievements = [...education[eduIndex].achievements];
        newAchievements[achievementIndex] = value;
        updateArrayItem('education', eduIndex, 'achievements', newAchievements);
    };

    const removeAchievement = (eduIndex, achievementIndex) => {
        const newAchievements = education[eduIndex].achievements.filter((_, i) => i !== achievementIndex);
        updateArrayItem('education', eduIndex, 'achievements', newAchievements);
    };


    return (
        <div className="space-y-6 animate-fadeIn">
            {/* Header */}
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-6 rounded-2xl">
                <h3 className="text-lg font-bold text-indigo-900 mb-2">Education</h3>
                <p className="text-indigo-700 text-sm">Detail your academic background and achievements.</p>
            </div>
            
            {/* Add Button */}
            <div className="flex items-center justify-between">
                <h4 className="text-lg font-semibold text-gray-800">Education History</h4>
                <button onClick={addNewEducation} className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg flex items-center gap-2">
                    <Plus className="w-4 h-4" /> Add Education
                </button>
            </div>

            {/* Education List */}
            {education.map((edu, index) => (
                <div key={index} className="p-6 bg-gradient-to-br from-white to-indigo-50 rounded-2xl border-2 border-indigo-200 animate-slideIn">
                    <div className="flex items-center justify-between mb-4">
                        <h5 className="font-bold text-gray-800">Education Entry #{index + 1}</h5>
                        <button onClick={() => removeArrayItem('education', index)} className="p-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                        {/* Institution */}
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Institution <span className="text-red-500">*</span></label>
                            <input
                                type="text"
                                value={edu.institution}
                                onChange={(e) => updateArrayItem('education', index, 'institution', e.target.value)}
                                className={`w-full px-3 py-2 border-2 rounded-lg ${errors?.education?.[index]?.institution ? 'border-red-300 bg-red-50' : 'focus:border-indigo-500'}`}
                                placeholder="University of Technology"
                            />
                            {errors?.education?.[index]?.institution && <p className="mt-2 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-4 h-4" />{errors.education[index].institution}</p>}
                        </div>

                        {/* Degree */}
                         <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Degree <span className="text-red-500">*</span></label>
                            <input
                                type="text"
                                value={edu.degree}
                                onChange={(e) => updateArrayItem('education', index, 'degree', e.target.value)}
                                className={`w-full px-3 py-2 border-2 rounded-lg ${errors?.education?.[index]?.degree ? 'border-red-300 bg-red-50' : 'focus:border-indigo-500'}`}
                                placeholder="B.S. in Computer Science"
                            />
                             {errors?.education?.[index]?.degree && <p className="mt-2 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-4 h-4" />{errors.education[index].degree}</p>}
                        </div>

                        {/* Place */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Place <span className="text-red-500">*</span></label>
                            <input
                                type="text"
                                value={edu.place}
                                onChange={(e) => updateArrayItem('education', index, 'place', e.target.value)}
                                className={`w-full px-3 py-2 border-2 rounded-lg ${errors?.education?.[index]?.place ? 'border-red-300 bg-red-50' : 'focus:border-indigo-500'}`}
                                placeholder="e.g., New York, NY"
                            />
                            {errors?.education?.[index]?.place && <p className="mt-2 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-4 h-4" />{errors.education[index].place}</p>}
                        </div>
                        
                        {/* Status */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Status <span className="text-red-500">*</span></label>
                            <select
                                value={edu.status}
                                onChange={(e) => updateArrayItem('education', index, 'status', e.target.value)}
                                className={`w-full px-3 py-2 border-2 rounded-lg bg-white ${errors?.education?.[index]?.status ? 'border-red-300 bg-red-50' : 'focus:border-indigo-500'}`}
                            >
                                <option>Completed</option>
                                <option>In-progress</option>
                            </select>
                             {errors?.education?.[index]?.status && <p className="mt-2 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-4 h-4" />{errors.education[index].status}</p>}
                        </div>

                        {/* Description (Optional) */}
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Description <span className="text-gray-400 font-normal">(Optional)</span></label>
                            <textarea
                                value={edu.description}
                                onChange={(e) => updateArrayItem('education', index, 'description', e.target.value)}
                                rows="3"
                                className="w-full px-3 py-2 border-2 rounded-lg resize-none focus:border-indigo-500"
                                placeholder="Describe your studies, coursework, or any relevant details..."
                            />
                        </div>

                        {/* Achievements (Optional) */}
                        <div className="md:col-span-2 space-y-3">
                            <div className="flex items-center justify-between">
                                <label className="text-sm font-medium text-gray-700">Achievements <span className="text-gray-400 font-normal">(Optional)</span></label>
                                <button onClick={() => addAchievement(index)} className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs rounded-lg flex items-center gap-1.5">
                                    <Plus className="w-3 h-3" /> Add Achievement
                                </button>
                            </div>
                            <div className="space-y-2">
                                {(edu.achievements || []).map((achievement, achievementIndex) => (
                                    <div key={achievementIndex} className="flex items-center gap-2">
                                        <input
                                            type="text"
                                            value={achievement}
                                            onChange={(e) => updateAchievement(index, achievementIndex, e.target.value)}
                                            className="flex-1 px-3 py-2 border-2 rounded-lg focus:border-indigo-500"
                                            placeholder={`Achievement #${achievementIndex + 1}`}
                                        />
                                        <button onClick={() => removeAchievement(index, achievementIndex)} className="p-2.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                ))}
                                {!edu.achievements || edu.achievements.length === 0 && (
                                    <p className="text-xs text-gray-500 italic py-2 text-center">No achievements added yet.</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            ))}

            {/* Empty State */}
            {education.length === 0 && (
                <div className="text-center py-12 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-300">
                    <GraduationCap className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-500">No education history added yet.</p>
                </div>
            )}
        </div>
    );
};

export default EducationStep;
