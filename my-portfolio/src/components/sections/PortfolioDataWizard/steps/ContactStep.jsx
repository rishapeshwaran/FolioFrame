import React from 'react';
import { AlertCircle } from 'lucide-react';

const ContactStep = ({ data, errors, updateData }) => {
    const { contact } = data;

    return (
        <div className="space-y-6 animate-fadeIn">
            <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-6 rounded-2xl">
                <h3 className="text-lg font-bold text-teal-900 mb-2">Contact Information</h3>
                <p className="text-teal-700 text-sm">How can people get in touch with you?</p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
                {/* Email */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email <span className="text-red-500">*</span></label>
                    <input type="email" value={contact.email} onChange={(e) => updateData('contact', 'email', e.target.value)} className={`w-full px-4 py-3 border-2 rounded-xl ${errors.email ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-teal-500'}`} placeholder="your.email@example.com" />
                    {errors.email && <p className="mt-2 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-4 h-4" />{errors.email}</p>}
                </div>
                {/* Phone */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone <span className="text-gray-400 font-normal">(Optional)</span></label>
                    <input type="tel" value={contact.phone} onChange={(e) => updateData('contact', 'phone', e.target.value)} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-500" placeholder="+1 (123) 456-7890" />
                </div>
                {/* LinkedIn */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">LinkedIn URL <span className="text-gray-400 font-normal">(Optional)</span></label>
                    <input type="url" value={contact.linkedin} onChange={(e) => updateData('contact', 'linkedin', e.target.value)} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-500" placeholder="https://linkedin.com/in/..." />
                </div>
                {/* GitHub */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">GitHub URL <span className="text-gray-400 font-normal">(Optional)</span></label>
                    <input type="url" value={contact.github} onChange={(e) => updateData('contact', 'github', e.target.value)} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-500" placeholder="https://github.com/..." />
                </div>
                {/* Facebook */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Facebook URL <span className="text-gray-400 font-normal">(Optional)</span></label>
                    <input type="url" value={contact.facebook} onChange={(e) => updateData('contact', 'facebook', e.target.value)} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-500" placeholder="https://facebook.com/..." />
                </div>
                {/* Twitter */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Twitter URL <span className="text-gray-400 font-normal">(Optional)</span></label>
                    <input type="url" value={contact.twitter} onChange={(e) => updateData('contact', 'twitter', e.target.value)} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-500" placeholder="https://twitter.com/..." />
                </div>
                {/* Instagram */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Instagram URL <span className="text-gray-400 font-normal">(Optional)</span></label>
                    <input type="url" value={contact.instagram} onChange={(e) => updateData('contact', 'instagram', e.target.value)} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-500" placeholder="https://instagram.com/..." />
                </div>
                {/* Location */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Location <span className="text-gray-400 font-normal">(Optional)</span></label>
                    <input type="text" value={contact.location} onChange={(e) => updateData('contact', 'location', e.target.value)} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-500" placeholder="City, Country" />
                </div>
            </div>
        </div>
    );
};

export default ContactStep;

