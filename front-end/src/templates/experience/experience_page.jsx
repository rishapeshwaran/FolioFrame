import React, { useState } from 'react';
import { Briefcase, Building, Calendar, MapPin, Sparkles, Terminal, Zap, TrendingUp, Award, CheckCircle } from 'lucide-react';

// Experience Template 1: Gradient Timeline (matches HeroTemplate1)
const ExperienceTemplate1 = ({ experiences }) => {
  return (
    <div className="min-h-screen w-full bg-slate-950 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 bg-purple-500/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-purple-500/30">
            <Sparkles className="w-4 h-4 text-purple-300" />
            <span className="text-purple-200 text-sm font-medium">Professional Journey</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-bold text-white mb-4">
            Work Experience
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl">
            My professional background and key contributions
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-pink-500 to-purple-500"></div>

          <div className="space-y-12">
            {experiences.map((item, index) => (
              <div key={index} className="relative pl-20">
                {/* Timeline dot */}
                <div className="absolute left-0 w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center border-4 border-slate-950 shadow-lg">
                  <Briefcase className="w-8 h-8 text-white" />
                </div>

                {/* Content card */}
                <div className="group bg-gradient-to-br from-purple-900/50 via-slate-900/50 to-slate-950/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8 hover:border-purple-500/40 transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-pink-600/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center gap-4 mb-4">
                      <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm font-semibold border border-purple-500/30">
                        {item.period}
                      </span>
                      {item.type && (
                        <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm font-semibold border border-blue-500/30">
                          {item.type}
                        </span>
                      )}
                      {item.current && (
                        <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm font-semibold border border-green-500/30">
                          Current
                        </span>
                      )}
                    </div>

                    <h3 className="text-2xl lg:text-3xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                      {item.role}
                    </h3>

                    <div className="flex items-center gap-2 mb-4">
                      <Building className="w-5 h-5 text-purple-300" />
                      <p className="text-xl text-purple-300 font-light">
                        {item.company}
                      </p>
                    </div>

                    {item.location && (
                      <div className="flex items-center gap-2 text-slate-400 mb-4">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{item.location}</span>
                      </div>
                    )}

                    {item.description && (
                      <p className="text-slate-300 leading-relaxed mb-4">
                        {item.description}
                      </p>
                    )}

                    {item.contributions && item.contributions.length > 0 && (
                      <div className="space-y-2 mb-4">
                        <p className="text-purple-300 text-sm font-semibold mb-2">Key Contributions:</p>
                        {item.contributions.map((contribution, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                            <span className="text-slate-300 text-sm">{contribution}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {item.technologies && item.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {item.technologies.map((tech, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-white/5 text-slate-300 rounded-lg text-sm border border-white/10"
                          >
                            {tech}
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

// Experience Template 2: Minimalist Cards (matches HeroTemplate2)
const ExperienceTemplate2 = ({ experiences }) => {
  return (
    <div className="min-h-screen w-full bg-white py-20 px-4 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-40"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-full mb-6">
            <Briefcase className="w-4 h-4 text-slate-700" />
            <span className="text-slate-700 text-sm font-medium">Career Path</span>
          </div>
          <h2 className="text-6xl lg:text-7xl font-bold bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent mb-4">
            Experience
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Professional roles and achievements
          </p>
        </div>

        {/* Experience Cards */}
        <div className="max-w-4xl mx-auto space-y-6">
          {experiences.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200"
            >
              <div className="flex flex-col md:flex-row gap-6">
                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center">
                    <Briefcase className="w-8 h-8 text-slate-700" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium">
                      {item.period}
                    </span>
                    {item.type && (
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                        {item.type}
                      </span>
                    )}
                    {item.current && (
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                        Current
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 mb-2">
                    {item.role}
                  </h3>

                  <div className="flex items-center gap-2 text-lg text-slate-600 mb-2">
                    <Building className="w-5 h-5" />
                    <span>{item.company}</span>
                  </div>

                  {item.location && (
                    <div className="flex items-center gap-2 text-slate-500 mb-4">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{item.location}</span>
                    </div>
                  )}

                  {item.description && (
                    <p className="text-slate-600 mb-4">
                      {item.description}
                    </p>
                  )}

                  {item.contributions && item.contributions.length > 0 && (
                    <div className="space-y-2 mb-4">
                      {item.contributions.map((contribution, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                          <span className="text-slate-600 text-sm">{contribution}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {item.technologies && item.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {item.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm"
                        >
                          {tech}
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

// Experience Template 3: Bold Cards (matches HeroTemplate3)
const ExperienceTemplate3 = ({ experiences }) => {
  return (
    <div className="min-h-screen w-full bg-slate-50 py-20 px-4 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-orange-200 to-transparent opacity-30"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-gradient-to-tr from-blue-200 to-transparent opacity-30"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <div className="inline-block bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-semibold mb-6 shadow-lg">
            ⚡ Career Timeline
          </div>
          <h2 className="text-6xl lg:text-7xl font-black text-slate-900 mb-6 leading-none">
            Work<br/>
            <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <p className="text-2xl text-slate-700 font-semibold">
            Professional Roles & Impact
          </p>
        </div>

        {/* Experience Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {experiences.map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border-8 border-white relative overflow-hidden"
            >
              <div className="absolute -inset-8 bg-gradient-to-r from-orange-400 to-pink-400 rounded-3xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity"></div>

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-pink-500 rounded-2xl flex items-center justify-center text-white">
                    <Briefcase className="w-8 h-8" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-lg text-sm font-bold inline-block w-fit">
                      {item.period}
                    </span>
                    {item.current && (
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-lg text-sm font-bold inline-block w-fit">
                        Current
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="text-2xl lg:text-3xl font-black text-slate-900 mb-3">
                  {item.role}
                </h3>

                <div className="flex items-center gap-2 text-xl text-slate-700 font-semibold mb-2">
                  <Building className="w-5 h-5" />
                  <p>{item.company}</p>
                </div>

                {item.location && (
                  <div className="flex items-center gap-2 text-slate-600 mb-4">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm font-medium">{item.location}</span>
                  </div>
                )}

                {item.description && (
                  <p className="text-slate-600 text-lg leading-relaxed mb-4">
                    {item.description}
                  </p>
                )}

                {item.contributions && item.contributions.length > 0 && (
                  <div className="space-y-2 mb-4">
                    {item.contributions.slice(0, 3).map((contribution, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-700 text-sm font-medium">{contribution}</span>
                      </div>
                    ))}
                  </div>
                )}

                {item.technologies && item.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {item.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-2 bg-slate-100 text-slate-700 rounded-xl text-sm font-medium"
                      >
                        {tech}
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

// Experience Template 4: Glassmorphism (matches HeroTemplate4)
const ExperienceTemplate4 = ({ experiences }) => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 py-20 px-4 relative overflow-hidden">
      {/* Animated background shapes */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-white rounded-full blur-3xl opacity-10 animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-yellow-300 rounded-full blur-3xl opacity-10 animate-pulse" style={{animationDelay: '2s'}}></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/30">
            <TrendingUp className="w-4 h-4 text-white" />
            <span className="text-white text-sm font-medium">Professional Growth</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-bold text-white mb-4">
            Experience
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Career milestones and achievements
          </p>
        </div>

        {/* Experience Cards */}
        <div className="max-w-5xl mx-auto space-y-6">
          {experiences.map((item, index) => (
            <div
              key={index}
              className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 hover:bg-white/15 transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row gap-6">
                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-white border border-white/30">
                    <Briefcase className="w-8 h-8" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="px-3 py-1 bg-white/10 text-white rounded-full text-sm font-semibold border border-white/20">
                      {item.period}
                    </span>
                    {item.type && (
                      <span className="px-3 py-1 bg-blue-400/20 text-blue-100 rounded-full text-sm font-semibold border border-blue-400/30">
                        {item.type}
                      </span>
                    )}
                    {item.current && (
                      <span className="px-3 py-1 bg-green-400/20 text-green-100 rounded-full text-sm font-semibold border border-green-400/30">
                        Current
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl lg:text-3xl font-bold text-white mb-2">
                    {item.role}
                  </h3>

                  <div className="flex items-center gap-2 text-xl text-white/90 mb-2 font-light">
                    <Building className="w-5 h-5" />
                    <p>{item.company}</p>
                  </div>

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

                  {item.contributions && item.contributions.length > 0 && (
                    <div className="space-y-2 mb-4">
                      {item.contributions.map((contribution, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-300 flex-shrink-0 mt-0.5" />
                          <span className="text-white/80 text-sm">{contribution}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {item.technologies && item.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {item.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-2 bg-white/10 text-white text-sm font-medium rounded-full border border-white/20"
                        >
                          {tech}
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

// Experience Template 5: Magazine Style (matches HeroTemplate5)
const ExperienceTemplate5 = ({ experiences }) => {
  return (
    <div className="min-h-screen w-full bg-neutral-50 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <div className="inline-block bg-black text-white px-4 py-2 text-xs font-bold uppercase tracking-wider mb-6 transform -rotate-1">
            Career History
          </div>
          <h2 className="text-7xl lg:text-8xl font-black text-black mb-6 leading-none uppercase">
            Work
            <br/>
            <span className="text-transparent" style={{WebkitTextStroke: '2px black'}}>
              Experience
            </span>
          </h2>
          <div className="flex items-center gap-6">
            <div className="h-1 w-16 bg-black"></div>
            <p className="text-xl text-neutral-600 font-bold uppercase tracking-wide">
              Roles & Achievements
            </p>
          </div>
        </div>

        {/* Experience Cards */}
        <div className="space-y-12">
          {experiences.map((item, index) => (
            <div key={index} className="relative">
              {/* Border effect */}
              <div className="absolute -inset-4 border-8 border-black rounded-2xl"></div>
              
              <div className="relative bg-white rounded-2xl p-8 shadow-2xl">
                <div className="flex flex-col md:flex-row gap-8">
                  {/* Icon & Date */}
                  <div className="flex-shrink-0">
                    <div className="w-24 h-24 bg-black text-white flex items-center justify-center mb-4">
                      <Briefcase className="w-12 h-12" />
                    </div>
                    <div className="bg-yellow-400 text-black px-4 py-2 font-black text-sm transform rotate-3 border-4 border-black inline-block">
                      {item.period}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {item.type && (
                        <span className="inline-block bg-black text-white px-4 py-1 font-bold uppercase text-xs">
                          {item.type}
                        </span>
                      )}
                      {item.current && (
                        <span className="inline-block bg-black text-white px-4 py-1 font-bold uppercase text-xs">
                          Current
                        </span>
                      )}
                    </div>

                    <h3 className="text-3xl lg:text-4xl font-black text-black mb-3 uppercase">
                      {item.role}
                    </h3>

                    <div className="flex items-center gap-2 text-xl text-neutral-700 font-bold mb-2 uppercase tracking-wide">
                      <Building className="w-5 h-5" />
                      <p>{item.company}</p>
                    </div>

                    {item.location && (
                      <div className="flex items-center gap-2 text-neutral-600 mb-4">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm font-bold uppercase">{item.location}</span>
                      </div>
                    )}

                    {item.description && (
                      <p className="text-neutral-700 text-lg leading-relaxed mb-4">
                        {item.description}
                      </p>
                    )}

                    {item.contributions && item.contributions.length > 0 && (
                      <div className="space-y-2 mb-4">
                        <p className="font-black uppercase text-sm mb-2">Key Achievements:</p>
                        {item.contributions.map((contribution, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <div className="w-2 h-2 bg-black mt-2 flex-shrink-0"></div>
                            <span className="text-neutral-700">{contribution}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {item.technologies && item.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-3">
                        {item.technologies.map((tech, i) => (
                          <span
                            key={i}
                            className="px-4 py-2 bg-black text-white font-bold uppercase text-xs"
                          >
                            {tech}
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

// Experience Template 6: Animated Gradient (matches HeroTemplate6)
const ExperienceTemplate6 = ({ experiences }) => {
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
            <span className="text-white/80 text-sm font-medium">Career Journey</span>
          </div>
          <h2 className="text-6xl sm:text-7xl lg:text-8xl font-black mb-6 leading-tight">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <p className="text-2xl sm:text-3xl text-white/90 max-w-3xl mx-auto font-light">
            Building impact through innovation
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="max-w-5xl mx-auto space-y-8">
          {experiences.map((item, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:border-purple-500/50 transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row gap-6">
                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white">
                    <Briefcase className="w-8 h-8" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="px-3 py-1 bg-white/5 text-white/80 rounded-full text-sm font-medium border border-white/10">
                      {item.period}
                    </span>
                    {item.type && (
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm font-medium border border-blue-500/30">
                        {item.type}
                      </span>
                    )}
                    {item.current && (
                      <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm font-medium border border-green-500/30">
                        Current
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl lg:text-3xl font-bold text-white mb-2">
                    {item.role}
                  </h3>

                  <div className="flex items-center gap-2 text-xl text-white/90 mb-2 font-light">
                    <Building className="w-5 h-5" />
                    <p>{item.company}</p>
                  </div>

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

                  {item.contributions && item.contributions.length > 0 && (
                    <div className="space-y-2 mb-4">
                      {item.contributions.map((contribution, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                          <span className="text-white/70 text-sm">{contribution}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {item.technologies && item.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {item.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-2 bg-white/5 text-white/80 rounded-full text-sm font-medium border border-white/10"
                        >
                          {tech}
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

// Experience Template 7: Terminal Style (matches HeroTemplate7)
const ExperienceTemplate7 = ({ experiences }) => {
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
              <span className="text-slate-400 text-sm font-mono">experience.sh</span>
            </div>
          </div>
          
          {/* Terminal Content */}
          <div className="p-8 font-mono">
            <div className="mb-6">
              <span className="text-green-400">guest@portfolio</span>
              <span className="text-white">:</span>
              <span className="text-blue-400">~</span>
              <span className="text-white">$ </span>
              <span className="text-white">./list_experience.sh</span>
            </div>
            
            <div className="text-cyan-400 text-sm mb-6">Fetching work history...</div>

            {/* Experience Items */}
            <div className="space-y-8">
              {experiences.map((item, index) => (
                <div key={index} className="border border-slate-700 rounded-lg p-6 bg-slate-900/50">
                  <div className="flex items-start gap-3 mb-4">
                    <Terminal className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <span className="text-yellow-400 text-sm">Period:</span>
                        <span className="text-slate-300 text-sm">{item.period}</span>
                        {item.current && (
                          <>
                            <span className="text-slate-600">|</span>
                            <span className="text-green-400 text-sm">Current</span>
                          </>
                        )}
                        {item.type && (
                          <>
                            <span className="text-slate-600">|</span>
                            <span className="text-blue-400 text-sm">{item.type}</span>
                          </>
                        )}
                      </div>

                      <h3 className="text-xl text-white font-bold mb-1">
                        {item.role}
                      </h3>

                      <div className="flex items-center gap-2 text-cyan-400 mb-2">
                        <span className="text-purple-400">$</span>
                        <span>Company: {item.company}</span>
                      </div>

                      {item.location && (
                        <div className="flex items-center gap-2 text-slate-400 text-sm mb-3">
                          <span className="text-purple-400">$</span>
                          <span>Location: {item.location}</span>
                        </div>
                      )}

                      {item.description && (
                        <p className="text-slate-400 text-sm mb-3 leading-relaxed">
                          {item.description}
                        </p>
                      )}

                      {item.contributions && item.contributions.length > 0 && (
                        <div className="mb-3">
                          <div className="text-yellow-400 text-sm mb-2">Contributions:</div>
                          <div className="space-y-1">
                            {item.contributions.map((contribution, i) => (
                              <div key={i} className="flex items-start gap-2">
                                <span className="text-green-400 text-xs">✓</span>
                                <span className="text-slate-400 text-sm">{contribution}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {item.technologies && item.technologies.length > 0 && (
                        <div>
                          <div className="text-yellow-400 text-sm mb-2">Tech Stack:</div>
                          <div className="flex flex-wrap gap-2">
                            {item.technologies.map((tech, i) => (
                              <span
                                key={i}
                                className="px-2 py-1 bg-slate-700 text-slate-300 rounded text-xs border border-slate-600"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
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
  );
};

// Experience Template 8: Bold Typography (matches HeroTemplate8)
const ExperienceTemplate8 = ({ experiences }) => {
  return (
     <div className="min-h-screen w-full bg-white py-12 sm:py-16 px-4 relative overflow-hidden">
                    {/* Decorative elements are slightly smaller and hidden on mobile */}
                    <div className="hidden md:block absolute top-16 right-16 w-48 h-48 border-4 border-orange-500 rounded-full"></div>
                    <div className="hidden md:block absolute bottom-16 left-16 w-36 h-36 bg-blue-500"></div>
                    <div className="hidden md:block absolute top-1/2 right-1/3 w-24 h-24 bg-yellow-400 rounded-full"></div>
              
                    <div className="relative z-10 max-w-6xl mx-auto">
                      {/* Section Header */}
                      <div className="mb-10 md:mb-12">
                        <div className="inline-flex items-center gap-2 bg-slate-900 text-white px-3 py-1.5 mb-6 transform -rotate-2">
                          <Zap className="w-4 h-4 text-yellow-400" />
                          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider">CAREER PATH</span>
                        </div>
                        
                        {/* Reduced font size for the main heading */}
                        <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-slate-900 mb-4 leading-none uppercase">
                          WORK<br/>
                          <span className="text-transparent" style={{WebkitTextStroke: '1.5px black'}}>
                            HISTORY
                          </span>
                        </h2>
                        
        
                        <div className="flex items-center gap-4">
                          <div className="h-1.5 w-16 sm:w-20 bg-orange-500"></div>
                            {/* Reduced font size for the sub-heading */}
                              <p className="text-lg sm:text-xl lg:text-2xl text-slate-700 font-bold uppercase tracking-wide">
                                Professional Experiance
                              </p>
                         </div>
                       </div>

        {/* Experience Timeline */}
        <div className="space-y-12">
          {experiences.map((item, index) => (
            <div key={index} className="group">
              <div className="flex flex-col md:flex-row gap-8">
                {/* Icon & Period */}
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-slate-900 text-white flex items-center justify-center hover:bg-orange-500 transition-all transform hover:rotate-12 mb-4">
                    <Briefcase className="w-10 h-10" />
                  </div>
                  <div className="bg-slate-900 text-white px-4 py-2 font-black text-sm inline-block mb-2">
                    {item.period}
                  </div>
                  {item.current && (
                    <div className="bg-orange-500 text-white px-4 py-2 font-black text-sm inline-block">
                      CURRENT
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1">
                  {item.type && (
                    <span className="inline-block bg-slate-900 text-white px-4 py-1 font-bold uppercase text-xs mb-4">
                      {item.type}
                    </span>
                  )}

                  <h3 className="text-4xl lg:text-5xl font-black text-slate-900 uppercase mb-3">
                    {item.role}
                  </h3>

                  <div className="flex items-center gap-3 text-2xl text-slate-700 font-bold mb-2 uppercase">
                    <Building className="w-6 h-6" />
                    <p>{item.company}</p>
                  </div>

                  {item.location && (
                    <div className="flex items-center gap-2 text-slate-600 mb-6">
                      <MapPin className="w-5 h-5" />
                      <span className="text-lg font-bold uppercase">{item.location}</span>
                    </div>
                  )}

                  {item.description && (
                    <p className="text-xl text-slate-600 mb-6 leading-relaxed">
                      {item.description}
                    </p>
                  )}

                  {item.contributions && item.contributions.length > 0 && (
                    <div className="mb-6">
                      <h4 className="text-lg font-black uppercase mb-3 text-slate-900">Impact:</h4>
                      <div className="space-y-2">
                        {item.contributions.map((contribution, i) => (
                          <div key={i} className="flex items-start gap-3">
                            <div className="w-3 h-3 bg-orange-500 mt-2 flex-shrink-0 transform rotate-45"></div>
                            <span className="text-slate-700 text-lg">{contribution}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {item.technologies && item.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-4">
                      {item.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-6 py-3 bg-slate-900 hover:bg-orange-500 text-white font-black uppercase tracking-wider transition-all transform hover:-translate-y-1 shadow-lg text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Separator */}
              {index < experiences.length - 1 && (
                <div className="h-px w-full bg-slate-200 mt-12"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Demo Component
const ExperienceDemo = ({activeTemplate}) => {
  const mockExperiences = [
    {
      role: "Senior Full Stack Developer",
      company: "Tech Innovations Inc.",
      period: "2022 - Present",
      current: true,
      type: "Full-time",
      location: "San Francisco, CA",
      description: "Leading development of cloud-native applications and mentoring junior developers in modern web technologies.",
      contributions: [
        "Architected and deployed microservices handling 1M+ daily requests",
        "Reduced application load time by 60% through optimization",
        "Led a team of 5 developers in agile development practices",
        "Implemented CI/CD pipelines reducing deployment time by 80%"
      ],
      technologies: ["React", "Node.js", "AWS", "Docker", "Kubernetes"]
    },
    {
      role: "Frontend Developer",
      company: "Digital Solutions Co.",
      period: "2020 - 2022",
      type: "Full-time",
      location: "New York, NY",
      description: "Developed responsive web applications and collaborated with design teams to create exceptional user experiences.",
      contributions: [
        "Built 15+ responsive web applications using React and TypeScript",
        "Improved website accessibility score from 65% to 95%",
        "Implemented design system used across 10+ products",
        "Mentored 3 junior developers in frontend best practices"
      ],
      technologies: ["React", "TypeScript", "Tailwind CSS", "GraphQL"]
    },
    {
      role: "Software Engineering Intern",
      company: "StartUp Labs",
      period: "Summer 2020",
      type: "Internship",
      location: "Remote",
      description: "Contributed to the development of a mobile application and participated in agile ceremonies.",
      contributions: [
        "Developed mobile app features used by 10,000+ users",
        "Fixed 50+ bugs and improved app stability",
        "Collaborated with cross-functional teams in daily standups",
        "Participated in code reviews and learned industry best practices"
      ],
      technologies: ["React Native", "Firebase", "Redux"]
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
      {activeTemplate === 1 && <ExperienceTemplate1 experiences={mockExperiences} />}
      {activeTemplate === 2 && <ExperienceTemplate2 experiences={mockExperiences} />}
      {activeTemplate === 3 && <ExperienceTemplate3 experiences={mockExperiences} />}
      {activeTemplate === 4 && <ExperienceTemplate4 experiences={mockExperiences} />}
      {activeTemplate === 5 && <ExperienceTemplate5 experiences={mockExperiences} />}
      {activeTemplate === 6 && <ExperienceTemplate6 experiences={mockExperiences} />}
      {activeTemplate === 7 && <ExperienceTemplate7 experiences={mockExperiences} />}
      {activeTemplate === 8 && <ExperienceTemplate8 experiences={mockExperiences} />}
    </div>
  );
};

export default ExperienceDemo;