import React from 'react';
import { AlertCircle } from 'lucide-react';

const HeroStep = ({ data, errors, updateData }) => {
    const { hero } = data;

    const handlePhotoUpload = (e) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            // Basic validation for file type and size (e.g., < 5MB)
            const allowedTypes = ['image/png', 'image/jpeg', 'image/gif'];
            if (!allowedTypes.includes(file.type)) {
                console.error("Invalid file type. Please select a PNG, JPG, or GIF.");
                return;
            }
            if (file.size > 5 * 1024 * 1024) {
                console.error("File is too large! Please select a file smaller than 5MB.");
                return;
            }

            const reader = new FileReader();
            reader.onload = (event) => {
                updateData('hero', 'photoUrl', event.target.result);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="space-y-6 animate-fadeIn">
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-2xl">
                <h3 className="text-lg font-bold text-purple-900 mb-2">Let's Start with the Basics</h3>
                <p className="text-purple-700 text-sm">This information will appear prominently on your portfolio's landing page</p>
            </div>
            {/* Full Name */}
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name <span className="text-red-500">*</span></label>
                <input
                    type="text"
                    value={hero.fullName}
                    onChange={(e) => updateData('hero', 'fullName', e.target.value)}
                    className={`w-full px-4 py-3 border-2 rounded-xl transition-all duration-200 ${errors.fullName ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-purple-500'}`}
                    placeholder="John Doe"
                />
                {errors.fullName && <p className="mt-2 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-4 h-4" />{errors.fullName}</p>}
            </div>
            {/* Tagline */}
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Professional Tagline <span className="text-red-500">*</span></label>
                <input
                    type="text"
                    value={hero.tagline}
                    onChange={(e) => updateData('hero', 'tagline', e.target.value)}
                    className={`w-full px-4 py-3 border-2 rounded-xl transition-all duration-200 ${errors.tagline ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-purple-500'}`}
                    placeholder="Full Stack Developer & UI/UX Designer"
                />
                {errors.tagline && <p className="mt-2 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-4 h-4" />{errors.tagline}</p>}
            </div>
            {/* Introduction */}
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Introduction <span className="text-red-500">*</span></label>
                <textarea
                    value={hero.intro}
                    onChange={(e) => updateData('hero', 'intro', e.target.value)}
                    rows="4"
                    className={`w-full px-4 py-3 border-2 rounded-xl transition-all duration-200 resize-none ${errors.intro ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-purple-500'}`}
                    placeholder="Brief introduction about yourself..."
                />
                {errors.intro && <p className="mt-2 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-4 h-4" />{errors.intro}</p>}
            </div>
            {/* Profile Photo Upload */}
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Profile Photo</label>
                <div className="mt-2 flex flex-col sm:flex-row items-center gap-4">
                    {hero.photoUrl ? (
                        <img src={hero.photoUrl} alt="Profile Preview" className="h-20 w-20 rounded-full object-cover" />
                    ) : (
                        <div className="h-20 w-20 rounded-full bg-gray-200 flex items-center justify-center text-gray-400">
                             <svg className="h-12 w-12" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                            </svg>
                        </div>
                    )}
                    <div className="flex items-center gap-3">
                        <label
                            htmlFor="file-upload"
                            className="cursor-pointer rounded-xl bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 transition-all"
                        >
                            <span>{hero.photoUrl ? 'Change' : 'Upload'} Photo</span>
                            <input
                                id="file-upload"
                                name="file-upload"
                                type="file"
                                className="sr-only"
                                accept="image/png, image/jpeg, image/gif"
                                onChange={handlePhotoUpload}
                            />
                        </label>
                        {hero.photoUrl && (
                            <button
                                type="button"
                                onClick={() => updateData('hero', 'photoUrl', '')}
                                className="rounded-xl px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 transition-all"
                            >
                                Remove
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HeroStep;
