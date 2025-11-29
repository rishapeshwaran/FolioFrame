import React, { useState } from 'react';
import { Award, ExternalLink, Calendar, Building2, CheckCircle, Sparkles, Terminal, Zap, Shield, Star } from 'lucide-react';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';
// Certificates Template 1: Gradient Cards (matches HeroTemplate1)
const CertificatesTemplate1 = ({ certificates }) => {
  return (
    <div className="min-h-screen w-full bg-slate-950 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 bg-purple-500/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-purple-500/30">
            <Sparkles className="w-4 h-4 text-purple-300" />
            <span className="text-purple-200 text-sm font-medium">Achievements</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-bold text-white mb-4">
            Certifications
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl">
            Professional certifications and credentials
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-purple-900/50 via-slate-900/50 to-slate-950/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl overflow-hidden hover:border-purple-500/40 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-pink-600/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="relative z-10 p-6">
                {/* Badge/Logo */}
                {cert.badge ? (
                  <div className="w-20 h-20 mb-4 rounded-xl overflow-hidden border-2 border-purple-500/30">
                    <img src={cert.badge} alt={cert.title} className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center mb-4 border-2 border-purple-500/30">
                    <Award className="w-10 h-10 text-white" />
                  </div>
                )}

                {/* Featured badge */}
                {cert.featured && (
                  <div className="absolute top-4 right-4">
                    <span className="inline-flex items-center gap-1 bg-yellow-500/20 text-yellow-300 px-2 py-1 rounded-full text-xs font-semibold border border-yellow-500/30">
                      <Star className="w-3 h-3" />
                      Featured
                    </span>
                  </div>
                )}

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                  {cert.title}
                </h3>

                <div className="flex items-center gap-2 text-purple-300 mb-3">
                  <Building2 className="w-4 h-4" />
                  <p className="text-sm font-light">{cert.organization}</p>
                </div>

                <div className="flex items-center gap-2 text-slate-400 mb-4">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">{cert.date}</span>
                </div>

                {cert.credentialId && (
                  <div className="mb-4">
                    <span className="text-xs text-slate-500">ID: {cert.credentialId}</span>
                  </div>
                )}

                {cert.skills && cert.skills.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {cert.skills.slice(0, 3).map((skill, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 bg-white/5 text-slate-300 rounded-lg text-xs border border-white/10"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}

                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-lg shadow-purple-500/30"
                >
                  <ExternalLink className="w-4 h-4" />
                  View Certificate
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Certificates Template 2: Minimalist Cards (matches HeroTemplate2)
const CertificatesTemplate2 = ({ certificates }) => {
  return (
    <div className="min-h-screen w-full bg-white py-20 px-4 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-40"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-full mb-6">
            <Award className="w-4 h-4 text-slate-700" />
            <span className="text-slate-700 text-sm font-medium">Credentials</span>
          </div>
          <h2 className="text-6xl lg:text-7xl font-bold bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent mb-4">
            Certificates
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Professional certifications and achievements
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200"
            >
              {/* Badge/Logo */}
              {cert.badge ? (
                <div className="w-16 h-16 mb-4 rounded-2xl overflow-hidden">
                  <img src={cert.badge} alt={cert.title} className="w-full h-full object-cover" />
                </div>
              ) : (
                <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
                  <Award className="w-8 h-8 text-slate-700" />
                </div>
              )}

              {cert.featured && (
                <span className="inline-block bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full text-xs font-semibold mb-3">
                  Featured
                </span>
              )}

              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {cert.title}
              </h3>

              <p className="text-slate-600 mb-2 text-sm">
                {cert.organization}
              </p>

              <div className="flex items-center gap-2 text-slate-500 mb-4">
                <Calendar className="w-4 h-4" />
                <span className="text-sm">{cert.date}</span>
              </div>

              {cert.credentialId && (
                <div className="mb-4 text-xs text-slate-400">
                  Credential ID: {cert.credentialId}
                </div>
              )}

              {cert.skills && cert.skills.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {cert.skills.slice(0, 2).map((skill, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-slate-100 text-slate-700 rounded-full text-xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}

              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-full text-sm font-medium transition-all w-full justify-center"
              >
                <ExternalLink className="w-4 h-4" />
                View
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Certificates Template 3: Bold Cards (matches HeroTemplate3)
const CertificatesTemplate3 = ({ certificates }) => {
  return (
    <div className="min-h-screen w-full bg-slate-50 py-20 px-4 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-orange-200 to-transparent opacity-30"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-gradient-to-tr from-blue-200 to-transparent opacity-30"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <div className="inline-block bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-semibold mb-6 shadow-lg">
            ⚡ Credentials
          </div>
          <h2 className="text-6xl lg:text-7xl font-black text-slate-900 mb-6 leading-none">
            My<br/>
            <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
              Certificates
            </span>
          </h2>
          <p className="text-2xl text-slate-700 font-semibold">
            Professional Achievements
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 border-8 border-white relative overflow-hidden"
            >
              <div className="absolute -inset-8 bg-gradient-to-r from-orange-400 to-pink-400 rounded-3xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity"></div>

              <div className="relative z-10">
                {/* Badge/Logo */}
                {cert.badge ? (
                  <div className="w-20 h-20 mb-4 rounded-2xl overflow-hidden border-4 border-orange-100">
                    <img src={cert.badge} alt={cert.title} className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-pink-500 rounded-2xl flex items-center justify-center mb-4">
                    <Award className="w-10 h-10 text-white" />
                  </div>
                )}

                {cert.featured && (
                  <div className="absolute top-4 right-4 bg-yellow-400 text-black px-3 py-1 rounded-xl font-bold text-xs shadow-lg">
                    TOP
                  </div>
                )}

                <h3 className="text-xl font-black text-slate-900 mb-2">
                  {cert.title}
                </h3>

                <p className="text-lg text-slate-700 font-semibold mb-2">
                  {cert.organization}
                </p>

                <div className="flex items-center gap-2 text-slate-600 mb-4">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm font-medium">{cert.date}</span>
                </div>

                {cert.skills && cert.skills.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {cert.skills.slice(0, 2).map((skill, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}

                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-slate-900 hover:bg-orange-500 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg w-full justify-center"
                >
                  <ExternalLink className="w-5 h-5" />
                  View Certificate
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Certificates Template 4: Glassmorphism (matches HeroTemplate4)
const CertificatesTemplate4 = ({ certificates }) => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 py-20 px-4 relative overflow-hidden">
      {/* Animated background shapes */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-white rounded-full blur-3xl opacity-10 animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-yellow-300 rounded-full blur-3xl opacity-10 animate-pulse" style={{animationDelay: '2s'}}></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/30">
            <Shield className="w-4 h-4 text-white" />
            <span className="text-white text-sm font-medium">Verified Credentials</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-bold text-white mb-4">
            Certifications
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Industry-recognized certifications
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 hover:bg-white/15 transition-all duration-300"
            >
              {/* Badge/Logo */}
              {cert.badge ? (
                <div className="w-16 h-16 mb-4 rounded-2xl overflow-hidden border-2 border-white/30">
                  <img src={cert.badge} alt={cert.title} className="w-full h-full object-cover" />
                </div>
              ) : (
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4 border border-white/30">
                  <Award className="w-8 h-8 text-white" />
                </div>
              )}

              {cert.featured && (
                <span className="inline-block bg-yellow-400/20 text-yellow-100 px-2 py-1 rounded-full text-xs font-semibold mb-3 border border-yellow-400/30">
                  Featured
                </span>
              )}

              <h3 className="text-xl font-bold text-white mb-2">
                {cert.title}
              </h3>

              <p className="text-white/90 mb-2 font-light">
                {cert.organization}
              </p>

              <div className="flex items-center gap-2 text-white/70 mb-4">
                <Calendar className="w-4 h-4" />
                <span className="text-sm">{cert.date}</span>
              </div>

              {cert.credentialId && (
                <div className="mb-4 text-xs text-white/60">
                  ID: {cert.credentialId}
                </div>
              )}

              {cert.skills && cert.skills.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {cert.skills.slice(0, 2).map((skill, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-white/10 text-white text-xs rounded-full border border-white/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}

              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white hover:bg-white/90 text-purple-600 px-4 py-2 rounded-xl text-sm font-semibold transition-all shadow-lg w-full justify-center"
              >
                <ExternalLink className="w-4 h-4" />
                View
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Certificates Template 5: Magazine Style (matches HeroTemplate5)
// const CertificatesTemplate5 = ({ certificates }) => {
//   return (
//     <div className="min-h-screen w-full bg-neutral-50 py-20 px-4">
//       <div className="max-w-7xl mx-auto">
//         {/* Section Header */}
//         <div className="mb-16">
//           <div className="inline-block bg-black text-white px-4 py-2 text-xs font-bold uppercase tracking-wider mb-6 transform -rotate-1">
//             Professional Credentials
//           </div>
//           <h2 className="text-7xl lg:text-8xl font-black text-black mb-6 leading-none uppercase">
//             Certified
//             <br/>
//             <span className="text-transparent" style={{WebkitTextStroke: '2px black'}}>
//               Skills
//             </span>
//           </h2>
//           <div className="flex items-center gap-6">
//             <div className="h-1 w-16 bg-black"></div>
//             <p className="text-xl text-neutral-600 font-bold uppercase tracking-wide">
//               Verified Achievements
//             </p>
//           </div>
//         </div>

//         {/* Certificates Grid */}
//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {certificates.map((cert, index) => (
//             <div key={index} className="relative">
//               {/* Border effect */}
//               <div className="absolute -inset-4 border-8 border-black rounded-2xl"></div>
              
//               <div className="relative bg-white rounded-2xl p-6 shadow-2xl">
//                 {/* Badge/Logo */}
//                 {cert.badge ? (
//                   <div className="w-20 h-20 mb-4 overflow-hidden">
//                     <img src={cert.badge} alt={cert.title} className="w-full h-full object-cover" />
//                   </div>
//                 ) : (
//                   <div className="w-20 h-20 bg-black text-white flex items-center justify-center mb-4">
//                     <Award className="w-10 h-10" />
//                   </div>
//                 )}

//                 {cert.featured && (
//                   <div className="absolute top-4 right-4 bg-yellow-400 text-black px-3 py-2 font-black text-xs transform rotate-3 border-4 border-black">
//                     TOP
//                   </div>
//                 )}

//                 <h3 className="text-2xl font-black text-black mb-2 uppercase">
//                   {cert.title}
//                 </h3>

//                 <p className="text-lg text-neutral-700 font-bold mb-2 uppercase tracking-wide">
//                   {cert.organization}
//                 </p>

//                 <div className="flex items-center gap-2 text-neutral-600 mb-4">
//                   <Calendar className="w-4 h-4" />
//                   <span className="text-sm font-bold uppercase">{cert.date}</span>
//                 </div>

//                 {cert.skills && cert.skills.length > 0 && (
//                   <div className="flex flex-wrap gap-2 mb-4">
//                     {cert.skills.slice(0, 2).map((skill, i) => (
//                       <span
//                         key={i}
//                         className="px-3 py-1 bg-black text-white font-bold uppercase text-xs"
//                       >
//                         {skill}
//                       </span>
//                     ))}
//                   </div>
//                 )}

//                 <a
//                   href={cert.url}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="inline-flex items-center gap-2 bg-black hover:bg-neutral-800 text-white px-6 py-3 rounded-none font-bold uppercase tracking-wide transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 w-full justify-center text-sm"
//                 >
//                   <ExternalLink className="w-4 h-4" />
//                   Verify
//                 </a>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

const CertificatesTemplate5 = ({ certificates }) => {
  return (
    // Responsive Padding: Adjusted vertical/horizontal padding for different screen sizes.
    <div className="min-h-screen w-full bg-neutral-50 py-12 px-4 sm:px-6 md:py-16 lg:py-20 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        {/* Responsive Margin: Reduced bottom margin on smaller screens. */}
        <div className="mb-12 md:mb-16">
          <div className="inline-block bg-black text-white px-4 py-2 text-xs font-bold uppercase tracking-wider mb-6 transform -rotate-1">
            Professional Credentials
          </div>
          {/* Responsive Typography: Scaled font size for the main heading. */}
          <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-black mb-6 leading-none uppercase">
            Certified
            <br />
            <span className="text-transparent" style={{ WebkitTextStroke: '2px black' }}>
              Skills
            </span>
          </h2>
          <div className="flex items-center gap-6">
            <div className="h-1 w-16 bg-black"></div>
            {/* Responsive Typography: Scaled font size for the subheading. */}
            <p className="text-base md:text-lg lg:text-xl text-neutral-600 font-bold uppercase tracking-wide">
              Verified Achievements
            </p>
          </div>
        </div>

        {/* Certificates Grid */}
        {/* Responsive Gaps: Increased the gap between grid items on larger screens. */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {certificates.map((cert, index) => (
            <div key={index} className="relative">
              {/* Border effect - Responsive Inset & Border Width */}
              {/* On mobile, the border is closer and thinner to save space. */}
              <div className="absolute -inset-2 border-4 md:-inset-4 md:border-8 border-black rounded-2xl"></div>
              
              {/* Responsive Padding inside the card */}
              <div className="relative bg-white rounded-2xl p-4 sm:p-6 shadow-2xl h-full flex flex-col">
                {/* Responsive Badge/Logo size */}
                <div className="flex-shrink-0">
                  {cert.badge ? (
                    <div className="w-16 h-16 md:w-20 md:h-20 mb-4 overflow-hidden">
                      <img src={cert.badge} alt={cert.title} className="w-full h-full object-cover" />
                    </div>
                  ) : (
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-black text-white flex items-center justify-center mb-4">
                      <Award className="w-8 h-8 md:w-10 md:h-10" />
                    </div>
                  )}
                </div>

                {cert.featured && (
                  <div className="absolute top-4 right-4 bg-yellow-400 text-black px-3 py-2 font-black text-xs transform rotate-3 border-4 border-black">
                    TOP
                  </div>
                )}
                
                {/* Use flex-grow to make content area fill available space, pushing button to the bottom */}
                <div className="flex-grow">
                  {/* Responsive Typography for card title */}
                  <h3 className="text-xl md:text-2xl font-black text-black mb-2 uppercase">
                    {cert.title}
                  </h3>

                  {/* Responsive Typography for organization */}
                  <p className="text-base md:text-lg text-neutral-700 font-bold mb-2 uppercase tracking-wide">
                    {cert.organization}
                  </p>

                  <div className="flex items-center gap-2 text-neutral-600 mb-4">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm font-bold uppercase">{cert.date}</span>
                  </div>

                  {cert.skills && cert.skills.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-6">
                      {cert.skills.slice(0, 3).map((skill, i) => ( // Show up to 3 skills
                        <span
                          key={i}
                          className="px-3 py-1 bg-black text-white font-bold uppercase text-xs"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Button container */}
                <div className="flex-shrink-0 mt-auto">
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-black hover:bg-neutral-800 text-white px-4 py-3 md:px-6 rounded-none font-bold uppercase tracking-wide transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 w-full justify-center text-xs md:text-sm"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Verify
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Certificates Template 6: Animated Gradient (matches HeroTemplate6)
const CertificatesTemplate6 = ({ certificates }) => {
  return (
    <div className="min-h-screen w-full bg-slate-950 py-20 px-4 relative overflow-hidden">
      {/* Animated background gradients */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-20 animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500 rounded-full blur-3xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.02)_1px,transparent_1px)] bg-[size:100px_100px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm border border-white/10 px-4 py-2 rounded-full mb-8">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-white/80 text-sm font-medium">Professional Credentials</span>
          </div>
          <h2 className="text-6xl sm:text-7xl lg:text-8xl font-black mb-6 leading-tight">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              Certificates
            </span>
          </h2>
          <p className="text-2xl sm:text-3xl text-white/90 max-w-3xl mx-auto font-light">
            Verified skills and achievements
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-purple-500/50 transition-all duration-300"
            >
              {/* Badge/Logo */}
              {cert.badge ? (
                <div className="w-16 h-16 mb-4 rounded-xl overflow-hidden">
                  <img src={cert.badge} alt={cert.title} className="w-full h-full object-cover" />
                </div>
              ) : (
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-4">
                  <Award className="w-8 h-8 text-white" />
                </div>
              )}

              {cert.featured && (
                <span className="inline-block bg-yellow-500/20 text-yellow-300 px-2 py-1 rounded-full text-xs font-semibold mb-3 border border-yellow-500/30">
                  Featured
                </span>
              )}

              <h3 className="text-xl font-bold text-white mb-2">
                {cert.title}
              </h3>

              <p className="text-white/90 mb-2 font-light">
                {cert.organization}
              </p>

              <div className="flex items-center gap-2 text-white/60 mb-4">
                <Calendar className="w-4 h-4" />
                <span className="text-sm">{cert.date}</span>
              </div>

              {cert.skills && cert.skills.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {cert.skills.slice(0, 2).map((skill, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-white/5 text-white/80 rounded-full text-xs border border-white/10"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}

              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-4 py-2 rounded-full text-sm font-semibold transition-all shadow-lg shadow-purple-500/30 w-full justify-center"
              >
                <ExternalLink className="w-4 h-4" />
                View
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Certificates Template 7: Terminal Style (matches HeroTemplate7)
// const CertificatesTemplate7 = ({ certificates }) => {
//   return (
//     <div className="min-h-screen w-full bg-slate-900 py-20 px-4">
//       <div className="max-w-7xl mx-auto">
//         {/* Terminal Window */}
//         <div className="bg-slate-800 rounded-lg shadow-2xl border border-slate-700 overflow-hidden">
//           {/* Terminal Header */}
//           <div className="bg-slate-700 px-4 py-3 flex items-center gap-2 border-b border-slate-600">
//             <div className="flex gap-2">
//               <div className="w-3 h-3 bg-red-500 rounded-full"></div>
//               <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
//               <div className="w-3 h-3 bg-green-500 rounded-full"></div>
//             </div>
//             <div className="flex-1 text-center">
//               <span className="text-slate-400 text-sm font-mono">certificates.sh</span>
//             </div>
//           </div>
          
//           {/* Terminal Content */}
//           <div className="p-8 font-mono">
//             <div className="mb-6">
//               <span className="text-green-400">guest@portfolio</span>
//               <span className="text-white">:</span>
//               <span className="text-blue-400">~</span>
//               <span className="text-white">$ </span>
//               <span className="text-white">./list_certificates.sh</span>
//             </div>
            
//             <div className="text-cyan-400 text-sm mb-6">Loading credentials...</div>

//             {/* Certificates Grid */}
//             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//               {certificates.map((cert, index) => (
//                 <div key={index} className="border border-slate-700 rounded-lg p-5 bg-slate-900/50 hover:border-green-500/50 transition-all">
//                   <div className="flex items-center gap-3 mb-3">
//                     <Terminal className="w-5 h-5 text-green-400" />
//                     <h3 className="text-white font-bold text-lg">
//                       {cert.title}
//                     </h3>
//                   </div>

//                   <div className="space-y-2 mb-4">
//                     <div className="flex items-center gap-2">
//                       <span className="text-yellow-400 text-sm">Organization:</span>
//                       <span className="text-slate-300 text-sm">{cert.organization}</span>
//                     </div>
//                     <div className="flex items-center gap-2">
//                       <span className="text-yellow-400 text-sm">Date:</span>
//                       <span className="text-slate-300 text-sm">{cert.date}</span>
//                     </div>
//                     {cert.credentialId && (
//                       <div className="flex items-center gap-2">
//                         <span className="text-yellow-400 text-sm">ID:</span>
//                         <span className="text-slate-400 text-xs">{cert.credentialId}</span>
//                       </div>
//                     )}
//                   </div>

//                   {cert.skills && cert.skills.length > 0 && (
//                     <div className="mb-4">
//                       <span className="text-purple-400 text-xs">Skills:</span>
//                       <div className="flex flex-wrap gap-2 mt-2">
//                         {cert.skills.slice(0, 2).map((skill, i) => (
//                           <span
//                             key={i}
//                             className="px-2 py-1 bg-slate-700 text-slate-300 rounded text-xs border border-slate-600"
//                           >
//                             {skill}
//                           </span>
//                         ))}
//                       </div>
//                     </div>
//                   )}

//                   <a
//                     href={cert.url}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-black px-4 py-2 rounded font-semibold text-sm transition-all w-full justify-center"
//                   >
//                     <span>./view.sh</span>
//                   </a>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Terminal Footer */}
//           <div className="bg-slate-800 border-t border-slate-700 p-6 font-mono">
//             <div>
//               <span className="text-green-400">guest@portfolio</span>
//               <span className="text-white">:</span>
//               <span className="text-blue-400">~</span>
//               <span className="text-white">$ </span>
//               <span className="text-white animate-pulse">_</span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

const CertificatesTemplate7 = ({ certificates }) => {
  return (
    <>
      {/* 3. Custom styles for Swiper pagination to match the terminal theme */}
      <style>
        {`
          .swiper-pagination-bullet {
            width: 8px;
            height: 8px;
            background-color: #475569; /* slate-600 */
            opacity: 1;
            transition: background-color 0.3s;
          }
          .swiper-pagination-bullet-active {
            background-color: #4ade80 !important; /* green-400 */
          }
        `}
      </style>

      <div className="min-h-screen w-full bg-slate-900 py-12 sm:py-20 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Terminal Window */}
          <div className="bg-slate-800 rounded-lg shadow-2xl border border-slate-700 overflow-hidden">
            {/* Terminal Header */}
            <div className="bg-slate-700 px-4 py-3 flex items-center gap-2 border-b border-slate-600">
              <div className="flex gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <div className="flex-1 text-center">
                <span className="text-slate-400 text-sm font-mono">certificates.sh</span>
              </div>
            </div>
            
            {/* Terminal Content now contains the slider */}
            <div className="p-6 sm:p-8 font-mono">
              <div className="mb-6">
                <span className="text-green-400">guest@portfolio</span>
                <span className="text-white">:</span>
                <span className="text-blue-400">~</span>
                <span className="text-white">$ </span>
                <span className="text-white">./list_certificates.sh</span>
              </div>
              
              <div className="text-cyan-400 text-sm mb-6">Loading credentials...</div>

              {/* Swiper component for auto-sliding certificates */}
              <Swiper
                modules={[Autoplay, Pagination]}
                loop={true}
                autoplay={{
                  delay: 3500,
                  disableOnInteraction: false,
                }}
                pagination={{ clickable: true }}
                // Responsive settings to avoid stretching on mobile
                slidesPerView={1.15}
                centeredSlides={true}
                spaceBetween={16}
                breakpoints={{
                  768: { // md
                    slidesPerView: 2,
                    spaceBetween: 24,
                    centeredSlides: false,
                  },
                  1024: { // lg
                    slidesPerView: 3,
                    spaceBetween: 24,
                    centeredSlides: false,
                  },
                }}
                className="pb-12" // Padding for pagination dots
              >
                {certificates.map((cert, index) => (
                  <SwiperSlide key={index} className="h-auto">
                    {/* h-full and flex ensure cards have same height */}
                    <div className="border border-slate-700 rounded-lg p-5 bg-slate-900/50 hover:border-green-500/50 transition-all h-full flex flex-col">
                      <div className="flex items-center gap-3 mb-3">
                        <Terminal className="w-5 h-5 text-green-400 flex-shrink-0" />
                        <h3 className="text-white font-bold text-base sm:text-lg truncate">
                          {cert.title}
                        </h3>
                      </div>

                      {/* flex-grow pushes the button to the bottom */}
                      <div className="space-y-2 mb-4 flex-grow">
                        <div className="flex items-center gap-2">
                          <span className="text-yellow-400 text-sm">Org:</span>
                          <span className="text-slate-300 text-sm truncate">{cert.organization}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-yellow-400 text-sm">Date:</span>
                          <span className="text-slate-300 text-sm">{cert.date}</span>
                        </div>
                        {cert.credentialId && (
                          <div className="flex items-center gap-2">
                            <span className="text-yellow-400 text-sm">ID:</span>
                            <span className="text-slate-400 text-xs truncate">{cert.credentialId}</span>
                          </div>
                        )}
                      </div>

                      {cert.skills && cert.skills.length > 0 && (
                        <div className="mb-4">
                          <span className="text-purple-400 text-xs">Skills:</span>
                          <div className="flex flex-wrap gap-2 mt-2">
                            {cert.skills.slice(0, 2).map((skill, i) => (
                              <span
                                key={i}
                                className="px-2 py-1 bg-slate-700 text-slate-300 rounded text-xs border border-slate-600"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-black px-4 py-2 rounded font-semibold text-sm transition-all w-full justify-center mt-auto"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>./view.sh</span>
                      </a>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            {/* Terminal Footer */}
            <div className="bg-slate-800 border-t border-slate-700 p-6 font-mono">
              <div>
                <span className="text-green-400">guest@portfolio</span>
                <span className="text-white">:</span>
                <span className="text-blue-400">~</span>
                <span className="text-white">$ </span>
                <span className="text-white animate-pulse">_</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
// Certificates Template 8: Bold Typography (matches HeroTemplate8)

const CertificatesTemplate8 = ({ certificates }) => {
  return (
    <>
      {/* 3. Add custom styles for Swiper pagination */}
      <style>
        {`
          .swiper-pagination-bullet {
            width: 10px;
            height: 10px;
            background-color: #cbd5e1; /* slate-300 */
            opacity: 1;
            transition: background-color 0.3s;
          }
          .swiper-pagination-bullet-active {
            background-color: #0f172a !important; /* slate-900 */
          }
        `}
      </style>

      <div className="min-h-screen w-full bg-white py-16 sm:py-20 px-4 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="hidden md:block absolute top-20 right-20 w-64 h-64 border-4 border-orange-500 rounded-full"></div>
        <div className="hidden md:block absolute bottom-20 left-20 w-48 h-48 bg-blue-500"></div>
        <div className="hidden lg:block absolute top-1/2 right-1/3 w-32 h-32 bg-yellow-400 rounded-full"></div>

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 bg-slate-900 text-white px-4 py-2 mb-8 transform -rotate-2">
              <Zap className="w-4 h-4 text-yellow-400" />
              <span className="text-sm font-bold uppercase tracking-wider">Credentials</span>
            </div>
            
            <h2 className="text-6xl sm:text-7xl lg:text-9xl font-black text-slate-900 mb-6 leading-none uppercase">
              My<br/>
              <span className="text-transparent" style={{WebkitTextStroke: '2px black'}}>
                Certs
              </span>
            </h2>
            
            <div className="flex items-center gap-6">
              <div className="h-2 w-24 bg-orange-500"></div>
              <p className="text-2xl sm:text-3xl text-slate-700 font-bold uppercase tracking-wide">
                Verified Skills
              </p>
            </div>
          </div>

          {/* Certificates Slider */}
          <Swiper
            modules={[Autoplay, Pagination]}
            loop={true}
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            slidesPerView={1.1} // Responsive setup starts here
            centeredSlides={true}
            spaceBetween={20}
            breakpoints={{
              640: { // sm
                slidesPerView: 2,
                spaceBetween: 30,
                centeredSlides: false,
              },
              1024: { // lg
                slidesPerView: 3,
                spaceBetween: 40,
                centeredSlides: false,
              },
            }}
            className="pb-16" // Padding for pagination
          >
            {certificates.map((cert, index) => (
              <SwiperSlide key={index} className="h-auto">
                {/* Card with flex-col and h-full for consistent height */}
                <div className="group h-full flex flex-col bg-white border-4 border-slate-900 p-6 transition-all transform hover:-translate-y-2 shadow-lg hover:shadow-2xl">
                    {/* Card content */}
                    <div className="flex-grow">
                        {cert.badge ? (
                            <div className="w-16 h-16 sm:w-20 sm:h-20 mb-4 overflow-hidden">
                                <img src={cert.badge} alt={cert.title} className="w-full h-full object-contain" />
                            </div>
                        ) : (
                            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-slate-900 text-white flex items-center justify-center mb-4 group-hover:bg-orange-500 transition-all transform group-hover:rotate-12">
                                <Award className="w-8 h-8 sm:w-10 sm:h-10" />
                            </div>
                        )}

                        {cert.featured && (
                            <span className="inline-block bg-yellow-400 text-black px-3 py-1 font-black text-xs mb-3 transform -rotate-2">
                                FEATURED
                            </span>
                        )}

                        <h3 className="text-xl sm:text-2xl font-black text-slate-900 uppercase mb-2 leading-tight">
                            {cert.title}
                        </h3>

                        <p className="text-base sm:text-lg text-slate-700 font-bold uppercase tracking-wide mb-2">
                            {cert.organization}
                        </p>

                        <div className="flex items-center gap-2 text-slate-600 mb-4">
                            <Calendar className="w-4 h-4" />
                            <span className="text-sm font-bold uppercase">{cert.date}</span>
                        </div>

                        {cert.skills && cert.skills.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-4">
                                {cert.skills.slice(0, 2).map((skill, i) => (
                                    <span key={i} className="px-3 py-1 bg-slate-900 text-white font-bold uppercase text-xs">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                    
                    {/* View Button (mt-auto pushes it to the bottom) */}
                    <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-auto inline-flex items-center gap-2 bg-slate-900 hover:bg-orange-500 text-white px-6 py-3 font-black uppercase tracking-wider transition-all transform hover:-translate-y-1 shadow-lg w-full justify-center text-sm"
                    >
                        <ExternalLink className="w-5 h-5" />
                        View Credential
                    </a>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </>
  );
};



// const CertificatesTemplate8 = ({ certificates }) => {
//   return (
//     <div className="min-h-screen w-full bg-white py-20 px-4 relative overflow-hidden flex items-center justify-center">
//       {/* Decorative elements */}
//       <div className="absolute top-20 right-20 w-64 h-64 border-4 border-orange-500 rounded-full opacity-50 lg:opacity-100"></div>
//       <div className="absolute bottom-20 left-20 w-48 h-48 bg-blue-500 opacity-50 lg:opacity-100"></div>
//       <div className="absolute top-1/2 right-1/3 w-32 h-32 bg-yellow-400 rounded-full opacity-50 lg:opacity-100"></div>

//       <div className="relative z-10 w-full max-w-7xl mx-auto">
//         {/* Section Header */}
//         <div className="mb-12 md:mb-16 text-center md:text-left">
//           <div className="inline-flex items-center gap-2 bg-slate-900 text-white px-4 py-2 mb-8 transform -rotate-2">
//             <Zap className="w-4 h-4 text-yellow-400" />
//             <span className="text-sm font-bold uppercase tracking-wider">Credentials</span>
//           </div>
          
//           <h2 className="text-6xl sm:text-7xl lg:text-9xl font-black text-slate-900 mb-6 leading-none uppercase">
//             Verified<br/>
//             <span className="text-transparent" style={{WebkitTextStroke: '2px black'}}>
//               Skills
//             </span>
//           </h2>
//         </div>

//         {/* Certificates Slider */}
//         <Swiper
//           modules={[Navigation, Pagination, A11y]}
//           spaceBetween={50}
//           slidesPerView={1}
//           navigation
//           pagination={{ clickable: true }}
//           loop={true}
//           className="cert-swiper" // Custom class for styling
//         >
//           {certificates.map((cert, index) => (
//             <SwiperSlide key={index}>
//               <div className="bg-white border-4 border-slate-900 shadow-2xl flex flex-col lg:flex-row items-stretch">
                
//                 {/* Left Side: Large Certificate Image */}
//                 <div className="w-full lg:w-3/5 flex-shrink-0">
//                   <img 
//                     src={cert.image} 
//                     alt={`${cert.title} certificate`} 
//                     className="w-full h-80 lg:h-full object-cover"
//                   />
//                 </div>

//                 {/* Right Side: Certificate Details */}
//                 <div className="w-full lg:w-2/5 p-8 flex flex-col">
//                   {cert.badge ? (
//                     <div className="w-20 h-20 mb-4 bg-slate-100 p-2">
//                       <img src={cert.badge} alt={`${cert.organization} logo`} className="w-full h-full object-contain" />
//                     </div>
//                   ) : (
//                     <div className="w-20 h-20 bg-slate-900 text-white flex items-center justify-center mb-4">
//                       <Award className="w-10 h-10" />
//                     </div>
//                   )}

//                   <h3 className="text-2xl lg:text-3xl font-black text-slate-900 uppercase mb-2 leading-tight">
//                     {cert.title}
//                   </h3>

//                   <p className="text-lg text-slate-700 font-bold uppercase tracking-wide mb-4">
//                     {cert.organization}
//                   </p>

//                   <div className="flex items-center gap-2 text-slate-600 mb-6">
//                     <Calendar className="w-5 h-5" />
//                     <span className="text-md font-bold uppercase">{cert.date}</span>
//                   </div>

//                   {cert.skills && cert.skills.length > 0 && (
//                     <div className="flex flex-wrap gap-2 mb-6">
//                       {cert.skills.slice(0, 3).map((skill, i) => (
//                         <span key={i} className="px-3 py-1 bg-slate-900 text-white font-bold uppercase text-xs">
//                           {skill}
//                         </span>
//                       ))}
//                     </div>
//                   )}
                  
//                   {/* View Button - pushed to the bottom */}
//                   <a
//                     href={cert.url}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="mt-auto inline-flex items-center gap-2 bg-slate-900 hover:bg-orange-500 text-white px-6 py-4 font-black uppercase tracking-wider transition-all transform hover:-translate-y-1 shadow-lg w-full justify-center text-sm"
//                   >
//                     <ExternalLink className="w-5 h-5" />
//                     View Credential
//                   </a>
//                 </div>

//               </div>
//             </SwiperSlide>
//           ))}
//         </Swiper>
//       </div>
//     </div>
//   );
// };


// Demo Component
const CertificatesDemo = ({activeTemplate}) => {
  const mockCertificates = [
    {
      title: "AWS Certified Solutions Architect",
      organization: "Amazon Web Services",
      date: "Jan 2024",
      credentialId: "AWS-SA-12345",
      badge: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=100&h=100&fit=crop",
      featured: true,
      skills: ["AWS", "Cloud Architecture"],
      url: "#"
    },
    {
      title: "Google Cloud Professional",
      organization: "Google Cloud",
      date: "Dec 2023",
      credentialId: "GCP-PRO-67890",
      badge: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=100&h=100&fit=crop",
      featured: false,
      skills: ["GCP", "DevOps"],
      url: "#"
    },
    {
      title: "Certified Kubernetes Administrator",
      organization: "Cloud Native Computing Foundation",
      date: "Nov 2023",
      credentialId: "CKA-54321",
      badge: null,
      featured: true,
      skills: ["Kubernetes", "Docker"],
      url: "#"
    },
    {
      title: "React Advanced Certification",
      organization: "Meta",
      date: "Oct 2023",
      credentialId: "META-REACT-789",
      badge: null,
      featured: false,
      skills: ["React", "JavaScript"],
      url: "#"
    },
    {
      title: "Certified Scrum Master",
      organization: "Scrum Alliance",
      date: "Sep 2023",
      credentialId: "CSM-98765",
      badge: null,
      featured: false,
      skills: ["Agile", "Scrum"],
      url: "#"
    },
    {
      title: "MongoDB Developer Certification",
      organization: "MongoDB University",
      date: "Aug 2023",
      credentialId: "MONGO-DEV-456",
      badge: null,
      featured: false,
      skills: ["MongoDB", "NoSQL"],
      url: "#"
    }
  ];

  // const [activeTemplate, setActiveTemplate] = useState(1);

  return (
    <div>
      {/* Template Switcher */}
      {/* <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-white rounded-full shadow-lg border border-slate-200 p-1 flex gap-1 overflow-x-auto max-w-[95vw]">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
          <button
            key={num}
            onClick={() => setActiveTemplate(num)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
              activeTemplate === num ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Style {num}
          </button>
        ))}
      </div> */}

      {/* Render Active Template */}
      {activeTemplate === 1 && <CertificatesTemplate1 certificates={mockCertificates} />}
      {activeTemplate === 2 && <CertificatesTemplate2 certificates={mockCertificates} />}
      {activeTemplate === 3 && <CertificatesTemplate3 certificates={mockCertificates} />}
      {activeTemplate === 4 && <CertificatesTemplate4 certificates={mockCertificates} />}
      {activeTemplate === 5 && <CertificatesTemplate5 certificates={mockCertificates} />}
      {activeTemplate === 6 && <CertificatesTemplate6 certificates={mockCertificates} />}
      {activeTemplate === 7 && <CertificatesTemplate7 certificates={mockCertificates} />}
      {activeTemplate === 8 && <CertificatesTemplate8 certificates={mockCertificates} />}
    </div>
  );
};

export default CertificatesDemo;