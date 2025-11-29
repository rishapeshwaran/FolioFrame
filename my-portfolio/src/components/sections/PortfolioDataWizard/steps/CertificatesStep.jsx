import React, { useState } from 'react';
import { Award, Plus, Trash2, UploadCloud, AlertCircle } from 'lucide-react';

const CertificatesStep = ({ data, errors, addArrayItem, removeArrayItem, updateArrayItem }) => {
    // FIX: Add a fallback to an empty array to prevent crashes if data.certificates is undefined.
    const certificates = data?.certificates || [];
    const [imageErrors, setImageErrors] = useState({});
    
    const addNewCertificate = () => {
        addArrayItem('certificates', { 
            title: '', 
            organization: '', 
            imageUrl: '',
            month: '',
            year: '',
            credentialId: '',
            skills: [],
            url: ''
        });
    };

    const handleImageUpload = (e, index) => {
        const newImageErrors = { ...imageErrors };
        delete newImageErrors[index];
        setImageErrors(newImageErrors);

        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const allowedTypes = ['image/png', 'image/jpeg', 'image/gif'];
            if (!allowedTypes.includes(file.type)) {
                setImageErrors(prev => ({ ...prev, [index]: "Invalid file type. Please use PNG, JPG, or GIF." }));
                return;
            }
            if (file.size > 200 * 1024) { // 200KB
                setImageErrors(prev => ({ ...prev, [index]: "File is too large. Max size is 200KB." }));
                return;
            }

            const reader = new FileReader();
            reader.onload = (event) => {
                updateArrayItem('certificates', index, 'imageUrl', event.target.result);
            };
            reader.readAsDataURL(file);
        }
    };
    
    const addSkill = (certIndex) => {
        const newSkills = [...(certificates[certIndex].skills || []), ''];
        updateArrayItem('certificates', certIndex, 'skills', newSkills);
    };

    const updateSkill = (certIndex, skillIndex, value) => {
        const newSkills = [...certificates[certIndex].skills];
        newSkills[skillIndex] = value;
        updateArrayItem('certificates', certIndex, 'skills', newSkills);
    };

    const removeSkill = (certIndex, skillIndex) => {
        const newSkills = certificates[certIndex].skills.filter((_, i) => i !== skillIndex);
        updateArrayItem('certificates', certIndex, 'skills', newSkills);
    };


    return (
        <div className="space-y-6 animate-fadeIn">
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-2xl">
                <h3 className="text-lg font-bold text-yellow-900 mb-2">Licenses & Certificates</h3>
                <p className="text-yellow-700 text-sm">List any certifications or licenses you've earned.</p>
            </div>
            <div className="flex items-center justify-between">
                <h4 className="text-lg font-semibold text-gray-800">Certificates List</h4>
                <button onClick={addNewCertificate} className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg flex items-center gap-2">
                    <Plus className="w-4 h-4" /> Add Certificate
                </button>
            </div>
            
            {certificates.map((cert, index) => (
                <div key={index} className="p-6 bg-gradient-to-br from-white to-yellow-50 rounded-2xl border-2 border-yellow-200 animate-slideIn">
                    <div className="flex items-center justify-between mb-4">
                        <h5 className="font-bold text-gray-800">Certificate {index + 1}</h5>
                        <button onClick={() => removeArrayItem('certificates', index)} className="p-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Certificate Title <span className="text-red-500">*</span></label>
                            <input 
                                type="text" 
                                value={cert.title} 
                                onChange={(e) => updateArrayItem('certificates', index, 'title', e.target.value)} 
                                className={`w-full px-3 py-2 border-2 rounded-lg ${errors?.certificates?.[index]?.title ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-yellow-500'}`} 
                                placeholder="AWS Certified Developer" 
                            />
                            {errors?.certificates?.[index]?.title && <p className="mt-2 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-4 h-4" />{errors.certificates[index].title}</p>}
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Issuing Organization <span className="text-red-500">*</span></label>
                            <input 
                                type="text" 
                                value={cert.organization} 
                                onChange={(e) => updateArrayItem('certificates', index, 'organization', e.target.value)} 
                                className={`w-full px-3 py-2 border-2 rounded-lg ${errors?.certificates?.[index]?.organization ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-yellow-500'}`} 
                                placeholder="Amazon Web Services" 
                            />
                             {errors?.certificates?.[index]?.organization && <p className="mt-2 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-4 h-4" />{errors.certificates[index].organization}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Month <span className="text-red-500">*</span></label>
                            <input 
                                type="text" 
                                value={cert.month} 
                                onChange={(e) => updateArrayItem('certificates', index, 'month', e.target.value)} 
                                className={`w-full px-3 py-2 border-2 rounded-lg ${errors?.certificates?.[index]?.month ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-yellow-500'}`} 
                                placeholder="e.g., June" 
                            />
                            {errors?.certificates?.[index]?.month && <p className="mt-2 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-4 h-4" />{errors.certificates[index].month}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Year <span className="text-red-500">*</span></label>
                            <input 
                                type="number" 
                                value={cert.year} 
                                onChange={(e) => updateArrayItem('certificates', index, 'year', e.target.value)} 
                                className={`w-full px-3 py-2 border-2 rounded-lg ${errors?.certificates?.[index]?.year ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-yellow-500'}`} 
                                placeholder="e.g., 2024" 
                            />
                            {errors?.certificates?.[index]?.year && <p className="mt-2 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-4 h-4" />{errors.certificates[index].year}</p>}
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Credential ID <span className="text-gray-400 font-normal">(Optional)</span></label>
                            <input type="text" value={cert.credentialId} onChange={(e) => updateArrayItem('certificates', index, 'credentialId', e.target.value)} className="w-full px-3 py-2 border-2 rounded-lg focus:border-yellow-500" placeholder="ABC-123-XYZ" />
                        </div>
                        
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Certificate URL <span className="text-red-500">*</span></label>
                            <input 
                                type="url" 
                                value={cert.url || ''} 
                                onChange={(e) => updateArrayItem('certificates', index, 'url', e.target.value)} 
                                className={`w-full px-3 py-2 border-2 rounded-lg ${errors?.certificates?.[index]?.url ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-yellow-500'}`} 
                                placeholder="https://example.com/certificate/123" 
                            />
                            {errors?.certificates?.[index]?.url && <p className="mt-2 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-4 h-4" />{errors.certificates[index].url}</p>}
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Certificate Image <span className="text-gray-400 font-normal">(Optional, max 200KB)</span></label>
                            <div>
                                {cert.imageUrl ? (
                                    <div className="flex flex-col items-center gap-4">
                                        <img src={cert.imageUrl} alt="Certificate Preview" className="w-full h-auto max-h-48 object-contain rounded-lg shadow-sm bg-gray-100 p-2" />
                                        <button
                                            type="button"
                                            onClick={() => updateArrayItem('certificates', index, 'imageUrl', '')}
                                            className="rounded-xl px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 transition-all"
                                        >
                                            Remove Image
                                        </button>
                                    </div>
                                ) : (
                                    <label
                                        htmlFor={`cert-image-upload-${index}`}
                                        className={`relative flex flex-col items-center justify-center w-full h-32 px-4 py-6 text-center bg-white border-2 border-dashed rounded-xl cursor-pointer hover:border-yellow-500 hover:bg-yellow-50 transition-all ${imageErrors[index] ? 'border-red-300 bg-red-50' : 'border-gray-300'}`}
                                    >
                                        <UploadCloud className="w-8 h-8 mx-auto text-gray-400" />
                                        <span className="mt-2 block text-sm font-semibold text-yellow-600">
                                            Upload an image
                                        </span>
                                        <span className="mt-1 block text-xs text-gray-500">
                                            PNG, JPG, GIF up to 200KB
                                        </span>
                                        <input
                                            id={`cert-image-upload-${index}`}
                                            name={`cert-image-upload-${index}`}
                                            type="file"
                                            className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
                                            accept="image/png, image/jpeg, image/gif"
                                            onChange={(e) => handleImageUpload(e, index)}
                                        />
                                    </label>
                                )}
                            </div>
                            {imageErrors[index] && <p className="mt-2 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-4 h-4" />{imageErrors[index]}</p>}
                        </div>

                        <div className="md:col-span-2 space-y-3">
                            <div className="flex items-center justify-between">
                                <label className="text-sm font-medium text-gray-700">Learned Skills</label>
                                <button onClick={() => addSkill(index)} className="px-3 py-1.5 bg-yellow-600 hover:bg-yellow-700 text-white text-xs rounded-lg flex items-center gap-1.5">
                                    <Plus className="w-3 h-3" /> Add Skill
                                </button>
                            </div>
                            <div className="space-y-2">
                                {(cert.skills || []).map((skill, skillIndex) => (
                                    <div key={skillIndex} className="flex items-center gap-2">
                                        <input
                                            type="text"
                                            value={skill}
                                            onChange={(e) => updateSkill(index, skillIndex, e.target.value)}
                                            className="flex-1 px-3 py-2 border-2 rounded-lg focus:border-yellow-500"
                                            placeholder={`Skill ${skillIndex + 1} (e.g., CloudFormation)`}
                                        />
                                        <button onClick={() => removeSkill(index, skillIndex)} className="p-2.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                ))}
                                {!cert.skills || cert.skills.length === 0 && (
                                    <p className="text-xs text-gray-500 italic py-2 text-center">No skills added yet.</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            ))}
            
            {certificates.length === 0 && (
                <div className="text-center py-12 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-300">
                    <Award className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-500">No certificates added yet.</p>
                </div>
            )}
        </div>
    );
};

export default CertificatesStep;

