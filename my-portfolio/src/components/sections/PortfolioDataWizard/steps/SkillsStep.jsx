import React from 'react';
import { Code, Plus, Trash2, X } from 'lucide-react';

const SkillsStep = ({ data, setData }) => {
    const { skills } = data;

    const addCategory = () => {
        setData(prev => ({ ...prev, skills: { categories: [...prev.skills.categories, { title: '', items: [''] }] } }));
    };

    const updateCategoryTitle = (catIndex, value) => {
        const newCategories = [...skills.categories];
        newCategories[catIndex].title = value;
        setData(prev => ({ ...prev, skills: { categories: newCategories } }));
    };

    const removeCategory = (catIndex) => {
        setData(prev => ({ ...prev, skills: { categories: skills.categories.filter((_, i) => i !== catIndex) } }));
    };

    const addSkillItem = (catIndex) => {
        const newCategories = [...skills.categories];
        newCategories[catIndex].items.push('');
        setData(prev => ({ ...prev, skills: { categories: newCategories } }));
    };

    const updateSkillItem = (catIndex, itemIndex, value) => {
        const newCategories = [...skills.categories];
        newCategories[catIndex].items[itemIndex] = value;
        setData(prev => ({ ...prev, skills: { categories: newCategories } }));
    };

    const removeSkillItem = (catIndex, itemIndex) => {
        const newCategories = [...skills.categories];
        newCategories[catIndex].items = newCategories[catIndex].items.filter((_, i) => i !== itemIndex);
        setData(prev => ({ ...prev, skills: { categories: newCategories } }));
    };

    return (
        <div className="space-y-6 animate-fadeIn">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-2xl">
                <h3 className="text-lg font-bold text-green-900 mb-2">Showcase Your Skills</h3>
                <p className="text-green-700 text-sm">Organize your skills into categories for better presentation.</p>
            </div>

            <div className="flex items-center justify-between">
                <h4 className="text-lg font-semibold text-gray-800">Skill Categories</h4>
                <button onClick={addCategory} className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg flex items-center gap-2">
                    <Plus className="w-4 h-4" /> Add Category
                </button>
            </div>

            {skills.categories.map((category, catIndex) => (
                <div key={catIndex} className="p-6 bg-gradient-to-br from-white to-green-50 rounded-2xl border-2 border-green-200 animate-slideIn">
                    <div className="flex items-center gap-3 mb-4">
                        <input
                            type="text"
                            value={category.title}
                            onChange={(e) => updateCategoryTitle(catIndex, e.target.value)}
                            className="flex-1 px-4 py-2.5 border-2 border-gray-200 rounded-lg font-medium focus:border-green-500"
                            placeholder="Category name (e.g., Frontend)"
                        />
                        <button onClick={() => removeCategory(catIndex)} className="p-2.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg">
                            <Trash2 className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="space-y-2 pl-2">
                        {category.items.map((item, itemIndex) => (
                            <div key={itemIndex} className="flex items-center gap-2">
                                <input
                                    type="text"
                                    value={item}
                                    onChange={(e) => updateSkillItem(catIndex, itemIndex, e.target.value)}
                                    className="flex-1 px-3 py-2 border-2 border-gray-200 rounded-lg text-sm focus:border-green-500"
                                    placeholder="Skill name (e.g., React)"
                                />
                                <button onClick={() => removeSkillItem(catIndex, itemIndex)} className="p-2 hover:bg-red-50 text-red-500 rounded-lg">
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                        <button onClick={() => addSkillItem(catIndex)} className="text-sm text-green-600 hover:text-green-700 font-medium flex items-center gap-1.5 py-1">
                            <Plus className="w-3 h-3" /> Add Skill
                        </button>
                    </div>
                </div>
            ))}

            {skills.categories.length === 0 && (
                <div className="text-center py-12 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-300">
                    <Code className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-500">No skill categories added yet.</p>
                </div>
            )}
        </div>
    );
};

export default SkillsStep;