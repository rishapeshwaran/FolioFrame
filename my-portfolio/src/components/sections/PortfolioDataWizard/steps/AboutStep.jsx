import React, { useState } from 'react';
import { AlertCircle, Plus, X, UploadCloud, FileText, Trash2 } from 'lucide-react';

const AboutStep = ({ data, errors, setData }) => {
    const { about } = data;
    const [resumeError, setResumeError] = useState('');

    const updateData = (field, value) => {
        setData(prev => ({ ...prev, about: { ...prev.about, [field]: value } }));
    };
    
    const addQuality = () => {
        setData(prev => ({ ...prev, about: { ...prev.about, qualities: [...prev.about.qualities, ''] } }));
    };

    const updateQuality = (index, value) => {
        const newQualities = [...about.qualities];
        newQualities[index] = value;
        setData(prev => ({ ...prev, about: { ...prev.about, qualities: newQualities } }));
    };

    const removeQuality = (index) => {
        setData(prev => ({ ...prev, about: { ...prev.about, qualities: about.qualities.filter((_, i) => i !== index) } }));
    };

    const handleResumeUpload = (e) => {
        setResumeError('');
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            // Validation for file type
            if (file.type !== 'application/pdf') {
                setResumeError("Invalid file type. Please select a PDF.");
                return;
            }
            // Validation for file size
            if (file.size > 200 * 1024) { // 200KB
                setResumeError("File is too large! Please select a file smaller than 200KB.");
                return;
            }

            const reader = new FileReader();
            reader.onload = (event) => {
                updateData('resumeUrl', event.target.result);
                updateData('resumeFilename', file.name); // Store filename for display
            };
            reader.readAsDataURL(file);
        }
    };


    return (
        <div className="space-y-6 animate-fadeIn">
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-2xl">
                <h3 className="text-lg font-bold text-blue-900 mb-2">Tell Your Story</h3>
                <p className="text-blue-700 text-sm">Share more details about yourself and what makes you unique.</p>
            </div>

            {/* About Me */}
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">About Me <span className="text-red-500">*</span></label>
                <textarea
                    value={about.shortIntro}
                    onChange={(e) => updateData('shortIntro', e.target.value)}
                    rows="5"
                    className={`w-full px-4 py-3 border-2 rounded-xl transition-all duration-200 resize-none ${errors.shortIntro ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-blue-500'}`}
                    placeholder="Tell us about yourself, your background, and what drives you..."
                />
                {errors.shortIntro && <p className="mt-2 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-4 h-4" />{errors.shortIntro}</p>}
            </div>

            {/* Passion */}
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Your Passion <span className="text-gray-400 font-normal">(Optional)</span></label>
                <textarea
                    value={about.passion}
                    onChange={(e) => updateData('passion', e.target.value)}
                    rows="3"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 resize-none"
                    placeholder="What are you passionate about? What motivates you?"
                />
            </div>

            {/* Core Qualities */}
            <div>
                <div className="flex items-center justify-between mb-3">
                    <label className="text-sm font-semibold text-gray-700">Core Qualities</label>
                    <button onClick={addQuality} className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg flex items-center gap-1.5">
                        <Plus className="w-4 h-4" /> Add Quality
                    </button>
                </div>
                <div className="space-y-2">
                    {about.qualities.map((quality, index) => (
                        <div key={index} className="flex items-center gap-2 animate-slideIn">
                            <input
                                type="text"
                                value={quality}
                                onChange={(e) => updateQuality(index, e.target.value)}
                                className="flex-1 px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:border-blue-500"
                                placeholder={`Quality ${index + 1} (e.g., Creative)`}
                            />
                            <button onClick={() => removeQuality(index)} className="p-2.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg">
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                    {about.qualities.length === 0 && (
                        <p className="text-sm text-gray-500 italic py-4 text-center bg-gray-50 rounded-lg">No qualities added yet.</p>
                    )}
                </div>
            </div>
            
            {/* Resume Upload */}
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Resume <span className="text-gray-400 font-normal">(Optional, PDF, max 200KB)</span></label>
                <div className="mt-2">
                    {about.resumeUrl ? (
                        <div className="flex items-center justify-between p-3 bg-gray-100 rounded-lg">
                            <div className="flex items-center gap-3 overflow-hidden">
                                <FileText className="w-6 h-6 text-blue-600 flex-shrink-0" />
                                <span className="text-sm font-medium text-gray-800 truncate">{about.resumeFilename || 'resume.pdf'}</span>
                            </div>
                            <button
                                type="button"
                                onClick={() => {
                                    updateData('resumeUrl', '');
                                    updateData('resumeFilename', '');
                                }}
                                className="p-2 text-red-600 hover:bg-red-100 rounded-full"
                            >
                                <Trash2 className="w-5 h-5" />
                            </button>
                        </div>
                    ) : (
                        <label
                            htmlFor="resume-upload"
                            className={`relative flex flex-col items-center justify-center w-full h-32 px-4 py-6 text-center bg-white border-2 border-dashed rounded-xl cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all ${resumeError ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}
                        >
                            <UploadCloud className="w-8 h-8 mx-auto text-gray-400" />
                            <span className="mt-2 block text-sm font-semibold text-blue-600">
                                Upload a file
                            </span>
                            <span className="mt-1 block text-xs text-gray-500">
                                PDF up to 200KB
                            </span>
                            <input
                                id="resume-upload"
                                name="resume-upload"
                                type="file"
                                className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
                                accept="application/pdf"
                                onChange={handleResumeUpload}
                            />
                        </label>
                    )}
                </div>
                {resumeError && <p className="mt-2 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-4 h-4" />{resumeError}</p>}
            </div>
        </div>
    );
};

export default AboutStep;

