import React, { useState } from 'react';
import { GraduationCap, Sparkles, MapPin, BookOpen, Calendar, Award, University, Trophy,Terminal, Star  } from 'lucide-react';

// --- MOCK DATA ---
// This data will be passed to each template component.


// Education Template 1: Gradient Timeline (matches HeroTemplate1)
const EducationTemplate1 = ({ education }) => {
  return (
    // Add responsive padding
    <div className="min-h-screen w-full bg-slate-950 py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header - Centered on mobile, left-aligned on desktop */}
        <div className="mb-12 md:mb-16 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-purple-500/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-purple-500/30">
            <Sparkles className="w-4 h-4 text-purple-300" />
            <span className="text-purple-200 text-sm font-medium">Academic Journey</span>
          </div>
          {/* Responsive Typography */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            Education
          </h2>
          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto lg:mx-0">
            My academic background and qualifications
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line with responsive positioning */}
          <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-pink-500 to-slate-900"></div>

          <div className="space-y-12">
            {education.map((item, index) => (
              // Responsive padding-left for timeline items
              <div key={index} className="relative pl-16 sm:pl-20">
                {/* Timeline dot with responsive size */}
                <div className="absolute left-0 top-0 w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center border-4 border-slate-950 shadow-lg">
                  <GraduationCap className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                </div>

                {/* Content card with responsive padding */}
                <div className="group bg-gradient-to-br from-purple-900/50 via-slate-900/50 to-slate-950/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6 sm:p-8 hover:border-purple-500/40 transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-pink-600/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-4">
                      <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs sm:text-sm font-semibold border border-purple-500/30">
                        {item.period}
                      </span>
                      {item.status && (
                        <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-xs sm:text-sm font-semibold border border-green-500/30">
                          {item.status}
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                      {item.degree}
                    </h3>

                    <p className="text-lg sm:text-xl text-purple-300 mb-4 font-light">
                      {item.institution}
                    </p>

                    {item.location && (
                      <div className="flex items-center gap-2 text-slate-400 mb-4">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{item.location}</span>
                      </div>
                    )}

                    {item.description && (
                      <p className="text-slate-300 text-base leading-relaxed mb-4">
                        {item.description}
                      </p>
                    )}

                    {item.achievements && item.achievements.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {item.achievements.map((achievement, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-white/5 text-slate-300 rounded-lg text-sm border border-white/10"
                          >
                            {achievement}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Education Template 2: Minimalist Cards (matches HeroTemplate2)
const EducationTemplate2 = ({ education }) => {
  return (
    // Add responsive padding
    <div className="min-h-screen w-full bg-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-10 right-10 w-64 h-64 sm:w-96 sm:h-96 bg-blue-100 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute bottom-10 left-10 w-64 h-64 sm:w-96 sm:h-96 bg-purple-100 rounded-full blur-3xl opacity-40"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-full mb-6">
            <BookOpen className="w-4 h-4 text-slate-700" />
            <span className="text-slate-700 text-sm font-medium">Learning Path</span>
          </div>
          {/* Responsive Typography */}
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent mb-4">
            Education
          </h2>
          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto">
            Academic achievements and certifications
          </p>
        </div>

        {/* Education Cards */}
        <div className="max-w-4xl mx-auto space-y-6">
          {education.map((item, index) => (
            <div
              key={index}
              className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200"
            >
              {/* Layout stacks on mobile, becomes a row on medium+ */}
              <div className="flex flex-col md:flex-row gap-6 text-center md:text-left items-center md:items-start">
                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center">
                    <GraduationCap className="w-8 h-8 text-slate-700" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  {/* Tags are centered on mobile */}
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-3">
                    <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium">
                      {item.period}
                    </span>
                    {item.status && (
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                        {item.status}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">
                    {item.degree}
                  </h3>

                  <p className="text-md sm:text-lg text-slate-600 mb-2">
                    {item.institution}
                  </p>

                  {item.location && (
                    <div className="flex items-center justify-center md:justify-start gap-2 text-slate-500 mb-4">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{item.location}</span>
                    </div>
                  )}

                  {item.description && (
                    <p className="text-slate-600 text-base mb-4">
                      {item.description}
                    </p>
                  )}

                  {item.achievements && item.achievements.length > 0 && (
                    <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                      {item.achievements.map((achievement, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm"
                        >
                          {achievement}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Education Template 3: Bold Cards (matches HeroTemplate3)
const EducationTemplate3 = ({ education }) => {
  return (
    // Add responsive padding
    <div className="min-h-screen w-full bg-slate-50 py-16 sm:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-orange-200 to-transparent opacity-30"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-gradient-to-tr from-blue-200 to-transparent opacity-30"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header - Centered on mobile, left-aligned on desktop */}
        <div className="mb-12 md:mb-16 text-center lg:text-left">
          <div className="inline-block bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-semibold mb-6 shadow-lg">
            ⚡ Academic Path
          </div>
          {/* Responsive Typography */}
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-slate-900 mb-6 leading-tight">
            My<br/>
            <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
              Education
            </span>
          </h2>
          <p className="text-xl sm:text-2xl text-slate-700 font-semibold">
            Degrees & Certifications
          </p>
        </div>

        {/* Education Cards - Stacks on mobile */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-8">
          {education.map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border-8 border-white relative overflow-hidden"
            >
              <div className="absolute -inset-8 bg-gradient-to-r from-orange-400 to-pink-400 rounded-3xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-pink-500 rounded-2xl flex items-center justify-center text-white flex-shrink-0">
                    <GraduationCap className="w-8 h-8" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-lg text-sm font-bold inline-block w-fit">
                      {item.period}
                    </span>
                    {item.status && (
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-lg text-sm font-bold inline-block w-fit">
                        {item.status}
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mb-3">
                  {item.degree}
                </h3>

                <p className="text-lg sm:text-xl text-slate-700 font-semibold mb-2">
                  {item.institution}
                </p>

                {item.location && (
                  <div className="flex items-center gap-2 text-slate-600 mb-4">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm font-medium">{item.location}</span>
                  </div>
                )}

                {item.description && (
                  <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-4">
                    {item.description}
                  </p>
                )}

                {item.achievements && item.achievements.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {item.achievements.map((achievement, i) => (
                      <span
                        key={i}
                        className="px-3 py-2 bg-slate-100 text-slate-700 rounded-xl text-sm font-medium"
                      >
                        {achievement}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Education Template 4: Glassmorphism (matches HeroTemplate4)
const EducationTemplate4 = ({ education }) => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 py-20 px-4 relative overflow-hidden">
      {/* Animated background shapes */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-white rounded-full blur-3xl opacity-10 animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-yellow-300 rounded-full blur-3xl opacity-10 animate-pulse" style={{animationDelay: '2s'}}></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/30">
            <Award className="w-4 h-4 text-white" />
            <span className="text-white text-sm font-medium">Qualifications</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-bold text-white mb-4">
            Education
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Academic credentials and achievements
          </p>
        </div>

        {/* Education Cards */}
        <div className="max-w-5xl mx-auto space-y-6">
          {education.map((item, index) => (
            <div
              key={index}
              className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 hover:bg-white/15 transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row gap-6">
                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-white border border-white/30">
                    <GraduationCap className="w-8 h-8" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="px-3 py-1 bg-white/10 text-white rounded-full text-sm font-semibold border border-white/20">
                      {item.period}
                    </span>
                    {item.status && (
                      <span className="px-3 py-1 bg-green-400/20 text-green-100 rounded-full text-sm font-semibold border border-green-400/30">
                        {item.status}
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl lg:text-3xl font-bold text-white mb-2">
                    {item.degree}
                  </h3>

                  <p className="text-xl text-white/90 mb-2 font-light">
                    {item.institution}
                  </p>

                  {item.location && (
                    <div className="flex items-center gap-2 text-white/70 mb-4">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{item.location}</span>
                    </div>
                  )}

                  {item.description && (
                    <p className="text-white/80 mb-4 leading-relaxed">
                      {item.description}
                    </p>
                  )}

                  {item.achievements && item.achievements.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {item.achievements.map((achievement, i) => (
                        <span
                          key={i}
                          className="px-3 py-2 bg-white/10 text-white text-sm font-medium rounded-full border border-white/20"
                        >
                          {achievement}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Education Template 5: Magazine Style (matches HeroTemplate5)
const EducationTemplate5 = ({ education }) => {
  return (
    // Add responsive padding for better spacing on all screen sizes
    <div className="min-h-screen w-full bg-neutral-50 py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header - Centered on mobile, left-aligned on larger screens */}
        <div className="mb-12 md:mb-16 text-center lg:text-left">
          <div className="inline-block bg-black text-white px-4 py-2 text-xs font-bold uppercase tracking-wider mb-6 transform -rotate-1">
            Academic Background
          </div>
          {/* Responsive font size for the main heading */}
          <h2 className="text-6xl sm:text-7xl lg:text-8xl font-black text-black mb-6 leading-none uppercase">
            Education
            <br/>
            <span className="text-transparent" style={{WebkitTextStroke: '2px black'}}>
              History
            </span>
          </h2>
          {/* Responsive alignment for the subtitle */}
          <div className="flex items-center gap-4 sm:gap-6 justify-center lg:justify-start">
            <div className="h-1 w-16 bg-black"></div>
            <p className="text-lg sm:text-xl text-neutral-600 font-bold uppercase tracking-wide">
              Degrees & Credentials
            </p>
          </div>
        </div>

        {/* Education Cards - Add more space between cards on mobile */}
        <div className="space-y-16">
          {education.map((item, index) => (
            <div key={index} className="relative">
              {/* Border effect with responsive inset and thickness */}
              <div className="absolute -inset-2 md:-inset-4 border-4 md:border-8 border-black rounded-2xl"></div>
              
              <div className="relative bg-white rounded-2xl p-6 sm:p-8 shadow-2xl">
                {/* Responsive internal layout: stacks on mobile, row on desktop */}
                <div className="flex flex-col md:flex-row gap-8">
                  
                  {/* Icon & Date - Centered on mobile */}
                  <div className="flex-shrink-0 flex flex-col items-center md:items-start">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 bg-black text-white flex items-center justify-center mb-4">
                      <GraduationCap className="w-10 h-10 sm:w-12 sm:h-12" />
                    </div>
                    <div className="bg-yellow-400 text-black px-4 py-2 font-black text-sm transform rotate-3 border-4 border-black inline-block">
                      {item.period}
                    </div>
                  </div>

                  {/* Content - Centered on mobile */}
                  <div className="flex-1 text-center md:text-left">
                    {item.status && (
                      <span className="inline-block bg-black text-white px-4 py-1 font-bold uppercase text-xs mb-4">
                        {item.status}
                      </span>
                    )}

                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-black mb-3 uppercase">
                      {item.degree}
                    </h3>

                    <p className="text-lg sm:text-xl text-neutral-700 font-bold mb-2 uppercase tracking-wide">
                      {item.institution}
                    </p>

                    {item.location && (
                      <div className="flex items-center justify-center md:justify-start gap-2 text-neutral-600 mb-4">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm font-bold uppercase">{item.location}</span>
                      </div>
                    )}

                    {item.description && (
                      <p className="text-neutral-700 text-base sm:text-lg leading-relaxed mb-4">
                        {item.description}
                      </p>
                    )}

                    {item.achievements && item.achievements.length > 0 && (
                      <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                        {item.achievements.map((achievement, i) => (
                          <span
                            key={i}
                            className="px-4 py-2 bg-black text-white font-bold uppercase text-xs"
                          >
                            {achievement}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Education Template 6: Animated Gradient (matches HeroTemplate6)
const EducationTemplate6 = ({ education }) => {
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
            <span className="text-white/80 text-sm font-medium">Academic Journey</span>
          </div>
          <h2 className="text-6xl sm:text-7xl lg:text-8xl font-black mb-6 leading-tight">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              Education
            </span>
          </h2>
          <p className="text-2xl sm:text-3xl text-white/90 max-w-3xl mx-auto font-light">
            Building knowledge, one degree at a time
          </p>
        </div>

        {/* Education Timeline */}
        <div className="max-w-5xl mx-auto space-y-8">
          {education.map((item, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:border-purple-500/50 transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row gap-6">
                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white">
                    <GraduationCap className="w-8 h-8" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="px-3 py-1 bg-white/5 text-white/80 rounded-full text-sm font-medium border border-white/10">
                      {item.period}
                    </span>
                    {item.status && (
                      <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm font-medium border border-green-500/30">
                        {item.status}
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl lg:text-3xl font-bold text-white mb-2">
                    {item.degree}
                  </h3>

                  <p className="text-xl text-white/90 mb-2 font-light">
                    {item.institution}
                  </p>

                  {item.location && (
                    <div className="flex items-center gap-2 text-white/60 mb-4">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{item.location}</span>
                    </div>
                  )}

                  {item.description && (
                    <p className="text-white/60 mb-4">
                      {item.description}
                    </p>
                  )}

                  {item.achievements && item.achievements.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {item.achievements.map((achievement, i) => (
                        <span
                          key={i}
                          className="px-3 py-2 bg-white/5 text-white/80 rounded-full text-sm font-medium border border-white/10"
                        >
                          {achievement}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Education Template 7: Terminal Style (matches HeroTemplate7)
const EducationTemplate7 = ({ education }) => {
  return (
    <div className="min-h-screen w-full bg-slate-900 py-20 px-4">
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
              <span className="text-slate-400 text-sm font-mono">education.sh</span>
            </div>
          </div>

          {/* Terminal Content */}
          <div className="p-8 font-mono">
            <div className="mb-6">
              <span className="text-green-400">guest@portfolio</span>
              <span className="text-white">:</span>
              <span className="text-blue-400">~</span>
              <span className="text-white">$ </span>
              <span className="text-white">./list_education.sh</span>
            </div>

            <div className="text-cyan-400 text-sm mb-6">Loading educational background...</div>

            {/* Education Items */}
            <div className="space-y-8">
              {education.map((item, index) => (
                <div key={index} className="border border-slate-700 rounded-lg p-6 bg-slate-900/50">
                  <div className="flex items-start gap-3 mb-4">
                    <Terminal className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <span className="text-yellow-400 text-sm">Period:</span>
                        <span className="text-slate-300 text-sm">{item.period}</span>
                        {item.status && (
                          <>
                            <span className="text-slate-600">|</span>
                            <span className="text-green-400 text-sm">{item.status}</span>
                          </>
                        )}
                      </div>
                      <h3 className="text-xl text-white font-bold mb-1">
                        {item.degree}
                      </h3>
                      <p className="text-cyan-400 mb-2">
                        {item.institution}
                      </p>
                      {item.location && (
                        <div className="flex items-center gap-2 text-slate-400 text-sm mb-3">
                          <span className="text-purple-400">$</span>
                          <span>Location: {item.location}</span>
                        </div>
                      )}

                      {item.description && (
                        <p className="text-slate-300 text-sm leading-relaxed mb-4">
                          <span className="text-green-400 mr-2">&gt;</span>{item.description}
                        </p>
                      )}

                      {item.achievements && item.achievements.length > 0 && (
                        <div>
                          <p className="text-yellow-400 text-sm mb-2">// Achievements</p>
                          <ul className="list-none space-y-1">
                            {item.achievements.map((achievement, i) => (
                              <li key={i} className="text-slate-400 text-sm flex items-start">
                                <span className="text-green-400 mr-2">-</span>
                                <span>{achievement}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Command Prompt at the end */}
            <div className="mt-8">
              <span className="text-green-400">guest@portfolio</span>
              <span className="text-white">:</span>
              <span className="text-blue-400">~</span>
              <span className="text-white">$ </span>
              <span className="w-2 h-4 bg-white inline-block animate-pulse"></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Education Template 8: Bold Typography (matches HeroTemplate8)
const EducationTemplate8 = ({ education }) => {
  return (
    <div className="min-h-screen w-full bg-white py-20 px-4 relative overflow-hidden">
      {/* Decorative elements matching the hero style */}
      <div className="absolute top-10 left-10 w-64 h-64 border-4 border-blue-500 rounded-full opacity-60"></div>
      <div className="absolute bottom-10 right-10 w-48 h-48 bg-yellow-400 opacity-60"></div>
      <div className="absolute top-1/2 -right-16 w-32 h-32 bg-orange-500 rounded-full opacity-60"></div>
      
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-7xl sm:text-8xl font-black text-slate-900 leading-none uppercase">
            <span className="text-transparent" style={{ WebkitTextStroke: '2px black' }}>ACADEMIC</span>
            <br />
            <span>JOURNEY</span>
          </h2>
          <div className="flex justify-center mt-6">
            <div className="h-2 w-24 bg-orange-500"></div>
          </div>
        </div>

        {/* Education List */}
        <div className="space-y-16">
          {education.map((item, index) => (
            <div key={index} className="grid md:grid-cols-12 gap-8 items-start">
              
              {/* Column 1: Icon and Period */}
              <div className="md:col-span-4 flex flex-col items-center md:items-start">
                <div className="w-24 h-24 bg-slate-900 text-white flex items-center justify-center mb-4 transform -rotate-6 shadow-xl">
                  <BookOpen className="w-12 h-12" />
                </div>
                <p className="font-black text-2xl text-slate-900 uppercase">{item.period.split(' - ')[1] || item.period}</p>
                <p className="text-slate-500 font-bold">{item.period}</p>
              </div>
              
              {/* Column 2: Details */}
              <div className="md:col-span-8 text-center md:text-left">
                <h3 className="text-4xl lg:text-5xl font-black text-slate-900 uppercase mb-3 leading-tight">
                  {item.degree}
                </h3>
                <p className="text-2xl text-blue-500 font-bold mb-4">
                  {item.institution}
                </p>
                <p className="text-lg text-slate-600 leading-relaxed mb-6 max-w-2xl mx-auto md:mx-0">
                  {item.description}
                </p>

                {/* Achievements styled as bold tags */}
                {item.achievements && item.achievements.length > 0 && (
                   <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                     {item.achievements.map((ach, i) => (
                       <div key={i} className="flex items-center gap-2 bg-yellow-400 text-slate-900 px-4 py-2 font-black text-sm uppercase tracking-wider">
                         <Star className="w-4 h-4" />
                         <span>{ach}</span>
                       </div>
                     ))}
                   </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- DEMO COMPONENT ---
// This component lets you switch between the different templates.
const EducationDemo = ({activeTemplate,portfolioData}) => {

  const mockEducation = portfolioData.education;
  console.log(mockEducation)

//   const mockEducation = [
//   {
//     degree: "Master of Science in Artificial Intelligence",
//     institution: "Stanford University",
//     period: "2022 - 2024",
//     status: "Graduated",
//     location: "Stanford, CA",
//     description: "Focused on deep learning, natural language processing, and computer vision. Thesis on generative adversarial networks.",
//     achievements: ["Dean's List", "Published a paper at NeurIPS", "GPA: 3.9/4.0"]
//   },
//   {
//     degree: "Bachelor of Science in Computer Science",
//     institution: "University of Technology",
//     period: "2018 - 2022",
//     status: "Graduated",
//     location: "New York, NY",
//     description: "Comprehensive curriculum covering data structures, algorithms, software engineering, and database systems.",
//     achievements: ["Summa Cum Laude", "President of Coding Club", "Won National Hackathon '21"]
//   },
//   {
//     degree: "High School Diploma",
//     institution: "Central High School",
//     period: "2014 - 2018",
//     status: "Completed",
//     location: "Anytown, USA",
//     description: "Specialized in advanced placement courses in Mathematics and Physics.",
//     achievements: ["Valedictorian", "Science Olympiad Captain"]
//   }
// ];

  return (
    <div>
      {/* Template Switcher */}
      {/* <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-white/70 backdrop-blur-sm rounded-full shadow-lg border border-slate-200 p-1 flex gap-1 overflow-x-auto max-w-[95vw]">
        {[1, 2, 3, 4, 5, 6,7,8].map((num) => (
          <button
            key={num}
            onClick={() => setActiveTemplate(num)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
              activeTemplate === num ? 'bg-slate-900 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Style {num}
          </button>
        ))}
      </div> */}
      

      {/* Render Active Template */}
      {activeTemplate === 1 && <EducationTemplate1 education={mockEducation} />}
      {activeTemplate === 2 && <EducationTemplate2 education={mockEducation} />}
      {activeTemplate === 3 && <EducationTemplate3 education={mockEducation} />}
      {activeTemplate === 4 && <EducationTemplate4 education={mockEducation} />}
      {activeTemplate === 5 && <EducationTemplate5 education={mockEducation} />}
      {activeTemplate === 6 && <EducationTemplate6 education={mockEducation} />}
      {activeTemplate === 7 && <EducationTemplate7 education={mockEducation} />}
      {activeTemplate === 8 && <EducationTemplate8 education={mockEducation} />}
    </div>
  );
};

export default EducationDemo;