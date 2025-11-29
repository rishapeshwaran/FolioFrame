import React, { useState } from 'react';
import { FolderOpen, Plus, Trash2, UploadCloud, AlertCircle } from 'lucide-react';

const ProjectsStep = ({ data, addArrayItem, removeArrayItem, updateArrayItem }) => {
    const { projects } = data;
    const [imageErrors, setImageErrors] = useState({});

    const addNewProject = () => {
        addArrayItem('projects', {
            title: '', description: '', imageUrl: '', skills: [],
            year: new Date().getFullYear(), featured: false, liveUrl: '', githubUrl: ''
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
                setImageErrors(prev => ({ ...prev, [index]: "Invalid file type. Please select a PNG, JPG, or GIF." }));
                return;
            }
            if (file.size > 200 * 1024) { // 200KB
                setImageErrors(prev => ({ ...prev, [index]: "File is too large! Please select a file smaller than 200KB." }));
                return;
            }

            const reader = new FileReader();
            reader.onload = (event) => {
                updateArrayItem('projects', index, 'imageUrl', event.target.result);
            };
            reader.readAsDataURL(file);
        }
    };

    // Handlers for skills
    const addSkill = (projectIndex) => {
        const newSkills = [...(projects[projectIndex].skills || []), ''];
        updateArrayItem('projects', projectIndex, 'skills', newSkills);
    };

    const updateSkill = (projectIndex, skillIndex, value) => {
        const newSkills = [...projects[projectIndex].skills];
        newSkills[skillIndex] = value;
        updateArrayItem('projects', projectIndex, 'skills', newSkills);
    };

    const removeSkill = (projectIndex, skillIndex) => {
        const newSkills = projects[projectIndex].skills.filter((_, i) => i !== skillIndex);
        updateArrayItem('projects', projectIndex, 'skills', newSkills);
    };

    return (
        <div className="space-y-6 animate-fadeIn">
            <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-2xl">
                <h3 className="text-lg font-bold text-orange-900 mb-2">Your Projects</h3>
                <p className="text-orange-700 text-sm">Showcase your best work and achievements.</p>
            </div>

            <div className="flex items-center justify-between">
                <h4 className="text-lg font-semibold text-gray-800">Project List</h4>
                <button onClick={addNewProject} className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg flex items-center gap-2">
                    <Plus className="w-4 h-4" /> Add Project
                </button>
            </div>

            {projects.map((project, index) => (
                <div key={index} className="p-6 bg-gradient-to-br from-white to-orange-50 rounded-2xl border-2 border-orange-200 animate-slideIn">
                    <div className="flex items-center justify-between mb-4">
                        <h5 className="font-bold text-gray-800">Project {index + 1}</h5>
                        <button onClick={() => removeArrayItem('projects', index)} className="p-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg">
                            <Trash2 className="w-4 h-4" />
                        </button>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                        {/* Project Fields */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Project Title</label>
                            <input type="text" value={project.title} onChange={(e) => updateArrayItem('projects', index, 'title', e.target.value)} className="w-full px-3 py-2 border-2 rounded-lg focus:border-orange-500" placeholder="E-Commerce Platform" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Year</label>
                            <input type="number" value={project.year} onChange={(e) => updateArrayItem('projects', index, 'year', e.target.value)} className="w-full px-3 py-2 border-2 rounded-lg focus:border-orange-500" placeholder="2024" />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
                            <textarea value={project.description} onChange={(e) => updateArrayItem('projects', index, 'description', e.target.value)} rows="3" className="w-full px-3 py-2 border-2 rounded-lg resize-none focus:border-orange-500" placeholder="Describe your project..."/>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Live URL</label>
                            <input type="url" value={project.liveUrl} onChange={(e) => updateArrayItem('projects', index, 'liveUrl', e.target.value)} className="w-full px-3 py-2 border-2 rounded-lg focus:border-orange-500" placeholder="https://..." />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">GitHub URL</label>
                            <input type="url" value={project.githubUrl} onChange={(e) => updateArrayItem('projects', index, 'githubUrl', e.target.value)} className="w-full px-3 py-2 border-2 rounded-lg focus:border-orange-500" placeholder="https://github.com/..." />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Project Image <span className="text-gray-400 font-normal">(Optional, max 200KB)</span></label>
                            <div className="mt-1">
                                {project.imageUrl ? (
                                    <div className="flex flex-col items-center gap-4">
                                        <img src={project.imageUrl} alt="Project Preview" className="w-full h-48 object-cover rounded-lg shadow-sm" />
                                        <button
                                            type="button"
                                            onClick={() => updateArrayItem('projects', index, 'imageUrl', '')}
                                            className="rounded-xl px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 transition-all"
                                        >
                                            Remove Image
                                        </button>
                                    </div>
                                ) : (
                                    <label
                                        htmlFor={`project-image-upload-${index}`}
                                        className={`relative flex flex-col items-center justify-center w-full h-32 px-4 py-6 text-center bg-white border-2 border-dashed rounded-xl cursor-pointer hover:border-orange-500 hover:bg-orange-50 transition-all ${imageErrors[index] ? 'border-red-300 bg-red-50' : 'border-gray-300'}`}
                                    >
                                        <UploadCloud className="w-8 h-8 mx-auto text-gray-400" />
                                        <span className="mt-2 block text-sm font-semibold text-orange-600">
                                            Upload an image
                                        </span>
                                        <span className="mt-1 block text-xs text-gray-500">
                                            PNG, JPG, GIF up to 200KB
                                        </span>
                                        <input
                                            id={`project-image-upload-${index}`}
                                            name={`project-image-upload-${index}`}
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
                         <div className="md:col-span-2">
                              <label className="flex items-center gap-2 cursor-pointer">
                                   <input type="checkbox" checked={project.featured} onChange={(e) => updateArrayItem('projects', index, 'featured', e.target.checked)} className="w-4 h-4 text-orange-600 rounded focus:ring-orange-500" />
                                   <span className="text-sm font-medium text-gray-700">Mark as Featured Project</span>
                              </label>
                         </div>
                        <div className="md:col-span-2 space-y-3">
                            <div className="flex items-center justify-between">
                                <label className="text-sm font-medium text-gray-700">Skills / Technologies Used</label>
                                <button onClick={() => addSkill(index)} className="px-3 py-1.5 bg-orange-600 hover:bg-orange-700 text-white text-xs rounded-lg flex items-center gap-1.5">
                                    <Plus className="w-3 h-3" /> Add Skill
                                </button>
                            </div>
                            <div className="space-y-2">
                                {(project.skills || []).map((skill, skillIndex) => (
                                    <div key={skillIndex} className="flex items-center gap-2">
                                        <input
                                            type="text"
                                            value={skill}
                                            onChange={(e) => updateSkill(index, skillIndex, e.target.value)}
                                            className="flex-1 px-3 py-2 border-2 rounded-lg focus:border-orange-500"
                                            placeholder={`Skill #${skillIndex + 1} (e.g., React)`}
                                        />
                                        <button onClick={() => removeSkill(index, skillIndex)} className="p-2.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                ))}
                                {(!project.skills || project.skills.length === 0) && (
                                    <p className="text-xs text-gray-500 italic py-2 text-center">No skills added yet.</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            ))}

            {projects.length === 0 && (
                <div className="text-center py-12 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-300">
                    <FolderOpen className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-500">No projects added yet.</p>
                </div>
            )}
        </div>
    );
};

export default ProjectsStep;

