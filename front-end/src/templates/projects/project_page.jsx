import React, { useState } from 'react';
import { ExternalLink, Github, ArrowRight, Star, Eye, Sparkles, Terminal, Code2, Rocket, Zap, Globe, Layers  } from 'lucide-react';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';

// Projects Template 1: Gradient Split Cards (matches HeroTemplate1)
const ProjectsTemplate1 = ({ projects }) => {
  return (
    // Add responsive padding
    <div className="min-h-screen w-full bg-slate-950 py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header - Centered on mobile, left-aligned on desktop */}
        <div className="mb-12 md:mb-16 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-purple-500/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-purple-500/30">
            <Sparkles className="w-4 h-4 text-purple-300" />
            <span className="text-purple-200 text-sm font-medium">My Portfolio</span>
          </div>
          {/* Responsive Typography */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto lg:mx-0">
            A collection of my best work showcasing creativity and technical excellence
          </p>
        </div>

        {/* Projects Grid - Stacks on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-purple-900/50 via-slate-900/50 to-slate-950/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl overflow-hidden hover:border-purple-500/40 transition-all duration-300 flex flex-col"
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent"></div>
              </div>

              {/* Project Info with responsive text */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex-grow">
                  <div className="flex items-center gap-2 mb-3">
                    {project.featured && (
                      <span className="inline-flex items-center gap-1 bg-purple-500/20 text-purple-300 px-2 py-1 rounded-full text-xs font-semibold border border-purple-500/30">
                        <Star className="w-3 h-3" />
                        Featured
                      </span>
                    )}
                    <span className="text-sm text-slate-500">{project.year}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-400 text-sm sm:text-base mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.skills.slice(0, 3).map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-white/5 text-slate-300 rounded-full text-xs font-medium border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 mt-auto">
                  <a
                    href={project.liveUrl}
                    className="flex-1 bg-purple-600 hover:bg-purple-700 text-white text-sm px-4 py-2 rounded-lg font-medium transition-all flex items-center justify-center gap-2 shadow-lg shadow-purple-500/30"
                  >
                    <ExternalLink className="w-4 h-4 text-white" />
                    View
                  </a>
                  <a
                    href={project.githubUrl}
                    className="w-10 h-10 flex-shrink-0 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-all border border-white/20"
                  >
                    <Github className="w-5 h-5 text-white" />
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

// Projects Template 2: Minimalist Cards (matches HeroTemplate2)
const ProjectsTemplate2 = ({ projects }) => {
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
            <Layers className="w-4 h-4 text-slate-700" />
            <span className="text-slate-700 text-sm font-medium">Recent Work</span>
          </div>
          {/* Responsive Typography */}
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent mb-4">
            Projects
          </h2>
          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto">
            Crafted with attention to detail and passion
          </p>
        </div>

        {/* Projects Grid - Stacks on mobile, 2 cols on md, 3 on lg */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white/70 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200"
            >
              {/* Project Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {project.featured && (
                  <div className="absolute top-4 right-4 bg-slate-900 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    Featured
                  </div>
                )}
              </div>

              {/* Project Info with responsive text */}
              <div className="p-6">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">
                  {project.title}
                </h3>

                <p className="text-slate-600 text-sm sm:text-base mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.skills.slice(0, 3).map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <a
                    href={project.liveUrl}
                    className="flex-1 bg-slate-900 hover:bg-slate-800 text-white text-sm px-4 py-2 rounded-full font-medium transition-all flex items-center justify-center gap-2"
                  >
                    View Project
                  </a>
                  <a
                    href={project.githubUrl}
                    className="w-10 h-10 flex-shrink-0 bg-slate-100 hover:bg-slate-200 rounded-full flex items-center justify-center transition-all"
                  >
                    <Github className="w-5 h-5 text-slate-700" />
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

// Projects Template 3: Bold Asymmetric (matches HeroTemplate3)
const ProjectsTemplate3 = ({ projects }) => {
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
            ⚡ Latest Projects
          </div>
          {/* Responsive Typography */}
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-slate-900 mb-6 leading-tight">
            My <br/>
            <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
              Portfolio
            </span>
          </h2>
          <p className="text-xl sm:text-2xl text-slate-700 font-semibold">
            Creative Solutions & Innovation
          </p>
        </div>

        {/* Projects Grid - Stacks on mobile */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border-8 border-white"
            >
              {/* Project Image */}
              <div className="relative h-64 overflow-hidden">
                <div className="absolute -inset-4 bg-gradient-to-r from-orange-400 to-pink-400 rounded-3xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {project.featured && (
                  <div className="absolute top-4 right-4 bg-yellow-400 text-black px-3 py-2 rounded-xl font-bold text-xs shadow-lg">
                    FEATURED
                  </div>
                )}
              </div>

              {/* Project Info with responsive text */}
              <div className="p-6">
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2">
                  {project.title}
                </h3>

                <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.skills.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <a
                    href={project.liveUrl}
                    className="group/btn flex-1 bg-slate-900 hover:bg-orange-500 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg flex items-center justify-center gap-2 text-sm"
                  >
                    View Live
                    <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                  <a
                    href={project.githubUrl}
                    className="w-12 h-12 flex-shrink-0 bg-white hover:bg-slate-900 text-slate-900 hover:text-white rounded-xl flex items-center justify-center transition-all shadow-md border border-slate-200"
                  >
                    <Github className="w-5 h-5" />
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

// Projects Template 4: Glassmorphism (matches HeroTemplate4)
const ProjectsTemplate4 = ({ projects }) => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 py-20 px-4 relative overflow-hidden">
      {/* Animated background shapes */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-white rounded-full blur-3xl opacity-10 animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-yellow-300 rounded-full blur-3xl opacity-10 animate-pulse" style={{animationDelay: '2s'}}></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/30">
            <Star className="w-4 h-4 text-white" />
            <span className="text-white text-sm font-medium">Top Projects</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-bold text-white mb-4">
            My Work
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Showcasing innovation and creative excellence
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl overflow-hidden hover:bg-white/15 transition-all duration-300"
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {project.featured && (
                  <div className="absolute top-4 right-4 bg-yellow-400 text-black px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                    Featured
                  </div>
                )}
              </div>

              {/* Project Info */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {project.title}
                </h3>

                <p className="text-white/70 mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.skills.slice(0, 3).map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-white/10 text-white text-xs font-medium rounded-full border border-white/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <a
                    href={project.liveUrl}
                    className="flex-1 bg-white hover:bg-white/90 text-purple-600 px-4 py-2 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 shadow-lg"
                  >
                    <ExternalLink className="w-4 h-4" />
                    View
                  </a>
                  <a
                    href={project.githubUrl}
                    className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-xl flex items-center justify-center transition-all border border-white/30"
                  >
                    <Github className="w-5 h-5 text-white" />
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

// Projects Template 5: Magazine Style (matches HeroTemplate5)
const ProjectsTemplate5 = ({ projects }) => {
  return (
    // Add responsive padding for better spacing on all screen sizes
    <div className="min-h-screen w-full bg-neutral-50 py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header - Centered on mobile, left-aligned on larger screens */}
        <div className="mb-12 md:mb-16 text-center lg:text-left">
          <div className="inline-block bg-black text-white px-4 py-2 text-xs font-bold uppercase tracking-wider mb-6 transform -rotate-1">
            Portfolio Showcase
          </div>
          {/* Responsive font size for the main heading */}
          <h2 className="text-6xl sm:text-7xl lg:text-8xl font-black text-black mb-6 leading-none uppercase">
            Featured
            <br/>
            <span className="text-transparent" style={{WebkitTextStroke: '2px black'}}>
              Works
            </span>
          </h2>
          {/* Responsive alignment for the subtitle */}
          <div className="flex items-center gap-4 sm:gap-6 justify-center lg:justify-start">
            <div className="h-1 w-16 bg-black"></div>
            <p className="text-lg sm:text-xl text-neutral-600 font-bold uppercase tracking-wide">
              Creative Excellence
            </p>
          </div>
        </div>

        {/* Projects Grid - Stacks to a single column on mobile */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-10">
          {projects.map((project, index) => (
            <div key={index} className="group relative">
              {/* Border effect with responsive inset and thickness */}
              <div className="absolute -inset-2 md:-inset-4 border-4 md:border-8 border-black rounded-2xl"></div>
              
              <div className="relative bg-white rounded-2xl overflow-hidden shadow-2xl">
                {/* Project Image with responsive height */}
                <div className="relative h-64 sm:h-72 md:h-80 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {project.featured && (
                    <div className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-yellow-400 text-black px-3 py-1.5 sm:px-4 sm:py-2 rounded-2xl font-black text-xs sm:text-sm shadow-xl rotate-3 border-2 sm:border-4 border-black">
                      TOP PICK
                    </div>
                  )}
                </div>

                {/* Project Info with responsive padding and font sizes */}
                <div className="p-4 sm:p-6">
                  <h3 className="text-2xl sm:text-3xl font-black text-black mb-2 uppercase">
                    {project.title}
                  </h3>
                  <p className="text-neutral-700 text-base sm:text-lg leading-relaxed mb-4">
                    {project.description}
                  </p>
                  
                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.skills.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-black text-white text-xs font-bold uppercase"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-4">
                    <a
                      href={project.liveUrl}
                      className="flex-1 bg-black hover:bg-neutral-800 text-white px-4 py-3 sm:px-6 sm:py-3 font-bold uppercase tracking-wide transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-center text-sm"
                    >
                      View Project
                    </a>
                    <a
                      href={project.githubUrl}
                      className="w-12 h-12 flex-shrink-0 bg-black text-white flex items-center justify-center hover:bg-yellow-400 hover:text-black transition-all"
                    >
                      <Github className="w-5 h-5" />
                    </a>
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

// Projects Template 6: Animated Gradient (matches HeroTemplate6)
const ProjectsTemplate6 = ({ projects }) => {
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
            <span className="text-white/80 text-sm font-medium">Selected Works</span>
          </div>
          <h2 className="text-6xl sm:text-7xl lg:text-8xl font-black mb-6 leading-tight">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-2xl sm:text-3xl text-white/90 max-w-3xl mx-auto font-light">
            Transforming ideas into reality
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 hover:border-purple-500/50 transition-all duration-300"
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent"></div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                  {project.title}
                </h3>

                <p className="text-white/60 mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.skills.slice(0, 3).map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-white/5 text-white/80 rounded-full text-xs font-medium border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <a
                    href={project.liveUrl}
                    className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-4 py-2 rounded-full font-semibold transition-all flex items-center justify-center gap-2 shadow-lg shadow-purple-500/30"
                  >
                    View
                  </a>
                  <a
                    href={project.githubUrl}
                    className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center transition-all border border-white/10"
                  >
                    <Github className="w-5 h-5 text-white" />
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

// Projects Template 7: Terminal Style (matches HeroTemplate7)
// const ProjectsTemplate7 = ({ projects }) => {
//   return (
//     <div className="min-h-screen w-full bg-slate-900 py-20 px-4">
//       <div className="max-w-7xl mx-auto">
//         {/* Terminal Header */}
//         <div className="bg-slate-800 rounded-t-lg shadow-2xl border border-slate-700">
//           <div className="bg-slate-700 px-4 py-3 flex items-center gap-2 border-b border-slate-600">
//             <div className="flex gap-2">
//               <div className="w-3 h-3 bg-red-500 rounded-full"></div>
//               <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
//               <div className="w-3 h-3 bg-green-500 rounded-full"></div>
//             </div>
//             <div className="flex-1 text-center">
//               <span className="text-slate-400 text-sm font-mono">projects.sh</span>
//             </div>
//           </div>
          
//           <div className="p-6 font-mono">
//             <div className="mb-4">
//               <span className="text-green-400">guest@portfolio</span>
//               <span className="text-white">:</span>
//               <span className="text-blue-400">~</span>
//               <span className="text-white">$ </span>
//               <span className="text-white">./list_projects.sh</span>
//             </div>
//             <div className="text-cyan-400 text-sm mb-4">Loading projects...</div>
//           </div>
//         </div>

//         {/* Projects Grid */}
//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
//           {projects.map((project, index) => (
//             <div
//               key={index}
//               className="group bg-slate-800 rounded-lg border border-slate-700 overflow-hidden hover:border-green-500/50 transition-all"
//             >
//               {/* Project Image */}
//               <div className="relative h-48 overflow-hidden bg-slate-900">
//                 <img
//                   src={project.image}
//                   alt={project.title}
//                   className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
//                 />
//               </div>

//               {/* Project Info */}
//               <div className="p-5 font-mono">
//                 <div className="flex items-center gap-2 mb-2">
//                   <Terminal className="w-4 h-4 text-green-400" />
//                   <h3 className="text-lg font-bold text-white">
//                     {project.title}
//                   </h3>
//                 </div>

//                 <p className="text-slate-400 text-sm mb-4 line-clamp-2">
//                   {project.description}
//                 </p>

//                 {/* Tech Stack */}
//                 <div className="mb-4">
//                   <span className="text-yellow-400 text-xs">Tech:</span>
//                   <div className="flex flex-wrap gap-2 mt-2">
//                     {project.tech.slice(0, 3).map((tech, i) => (
//                       <span
//                         key={i}
//                         className="px-2 py-1 bg-slate-700 text-slate-300 rounded text-xs border border-slate-600"
//                       >
//                         {tech}
//                       </span>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Actions */}
//                 <div className="flex gap-2">
//                   <a
//                     href={project.liveUrl}
//                     className="flex-1 bg-green-500 hover:bg-green-600 text-black px-4 py-2 rounded font-semibold text-sm transition-all text-center"
//                   >
//                     ./view.sh
//                   </a>
//                   <a
//                     href={project.githubUrl}
//                     className="w-10 h-10 bg-slate-700 hover:bg-slate-600 rounded flex items-center justify-center transition-all border border-slate-600"
//                   >
//                     <Github className="w-4 h-4 text-white" />
//                   </a>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

const ProjectsTemplate7 = ({ projects }) => {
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
          {/* Terminal Header */}
          <div className="bg-slate-800 rounded-t-lg shadow-2xl border border-slate-700">
            <div className="bg-slate-700 px-4 py-3 flex items-center gap-2 border-b border-slate-600">
              <div className="flex gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <div className="flex-1 text-center">
                <span className="text-slate-400 text-sm font-mono">projects.sh</span>
              </div>
            </div>
            
            <div className="p-6 font-mono">
              <div className="mb-4">
                <span className="text-green-400">guest@portfolio</span>
                <span className="text-white">:</span>
                <span className="text-blue-400">~</span>
                <span className="text-white">$ </span>
                <span className="text-white">./list_projects.sh</span>
              </div>
              <div className="text-cyan-400 text-sm mb-4">Fetching projects...</div>
            </div>
          </div>

          {/* Swiper component for auto-sliding projects */}
          <Swiper
            modules={[Autoplay, Pagination]}
            loop={true}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
            // Responsive configuration to prevent stretching on mobile
            slidesPerView={1.15}
            centeredSlides={true}
            spaceBetween={16}
            breakpoints={{
              // For screens 768px and larger (tablets)
              768: {
                slidesPerView: 2,
                spaceBetween: 24,
                centeredSlides: false,
              },
              // For screens 1024px and larger (desktops)
              1024: {
                slidesPerView: 3,
                spaceBetween: 24,
                centeredSlides: false,
              },
            }}
            // Add top and bottom padding for spacing and pagination
            className="pt-8 pb-12"
          >
            {projects.map((project, index) => (
              <SwiperSlide key={index} className="h-auto">
                {/* h-full and flex ensure all cards have the same height */}
                <div
                  className="group bg-slate-800 rounded-lg border border-slate-700 h-full flex flex-col overflow-hidden hover:border-green-500/50 transition-all"
                >
                  <div className="relative h-48 overflow-hidden bg-slate-900">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                    />
                  </div>

                  <div className="p-5 font-mono flex flex-col flex-grow">
                    <div className="flex items-center gap-2 mb-2">
                      <Terminal className="w-4 h-4 text-green-400 flex-shrink-0" />
                      <h3 className="text-lg font-bold text-white truncate">
                        {project.title}
                      </h3>
                    </div>

                    {/* flex-grow allows this element to take up available space, pushing the buttons to the bottom */}
                    <p className="text-slate-400 text-sm mb-4 line-clamp-2 flex-grow">
                      {project.description}
                    </p>
                    <div className="mb-4">
                      <span className="text-yellow-400 text-xs">Tech:</span>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {project.skills.slice(0, 3).map((tech, i) => (
                          <span
                            key={i}
                            className="px-2 py-1 bg-slate-700 text-slate-300 rounded text-xs border border-slate-600"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* mt-auto keeps the buttons aligned at the bottom of the card */}
                    <div className="flex gap-2 mt-auto">
                      <a
                        href={project.liveUrl}
                        className="flex-1 bg-green-500 hover:bg-green-600 text-black px-4 py-2 rounded font-semibold text-sm transition-all text-center"
                      >
                        ./view.sh
                      </a>
                      <a
                        href={project.githubUrl}
                        className="w-10 h-10 bg-slate-700 hover:bg-slate-600 rounded flex items-center justify-center transition-all border border-slate-600 flex-shrink-0"
                      >
                        <Github className="w-4 h-4 text-white" />
                      </a>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </>
  );
};


// Projects Template 8: Bold Typography (matches HeroTemplate8)
const ProjectsTemplate8 = ({ projects }) => {
  return (
    <>
      {/* 3. Custom styles for Swiper pagination to match the theme */}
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
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider">Portfolio</span>
            </div>
            
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-slate-900 mb-4 leading-none uppercase">
              My<br/>
              <span className="text-transparent" style={{WebkitTextStroke: '1.5px black'}}>
                Work
              </span>
            </h2>
            
            <div className="flex items-center gap-4">
              <div className="h-1.5 w-16 sm:w-20 bg-orange-500"></div>
              <p className="text-lg sm:text-xl lg:text-2xl text-slate-700 font-bold uppercase tracking-wide">
                Creative Projects
              </p>
            </div>
          </div>

          {/* Swiper component for auto-sliding projects */}
          <Swiper
            modules={[Autoplay, Pagination]}
            loop={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
            // Responsive settings for slides per view and spacing
            slidesPerView={1.15} // Base: show 1 and a bit of the next
            centeredSlides={true}  // Base: center the active slide
            spaceBetween={20}      // Base: space between slides
            breakpoints={{
              640: { // sm
                slidesPerView: 2,
                spaceBetween: 30,
                centeredSlides: false, // Un-center for multi-slide view
              },
              1024: { // lg
                slidesPerView: 3,
                spaceBetween: 40,
                centeredSlides: false,
              },
            }}
            // Add horizontal margin on mobile and padding for pagination
            className="!mx-4 sm:!mx-0 pb-16"
          >
            {projects.map((project, index) => (
              <SwiperSlide key={index} className="h-auto">
                {/* Card with h-full and flex to ensure consistent heights */}
                <div className="group relative bg-white border-4 border-slate-900 p-4 md:p-6 shadow-lg h-full flex flex-col">
                  <div className="relative h-56 sm:h-64 overflow-hidden mb-6">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {project.featured && (
                      <div className="absolute top-4 right-4 bg-yellow-400 text-black px-3 py-1.5 font-black text-xs transform rotate-3 border-2 border-black shadow-lg">
                        FEATURED
                      </div>
                    )}
                  </div>

                  {/* flex-grow pushes buttons to the bottom */}
                  <div className="flex flex-col flex-grow">
                    <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mb-3 uppercase leading-tight">
                      {project.title}
                    </h3>
                    <p className="text-base text-slate-600 mb-5 leading-relaxed flex-grow">
                      {project.description}
                    </p>
                    
                    <div className="mb-5">
                      <div className="flex flex-wrap gap-2">
                        {project.skills.map((tech, i) => (
                          <span key={i} className="px-3 py-1.5 bg-slate-900 text-white font-bold uppercase text-xs">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* mt-auto ensures this div is at the bottom */}
                    <div className="flex gap-3 mt-auto">
                      <a
                        href={project.liveUrl}
                        className="group/btn flex-1 bg-slate-900 hover:bg-orange-500 text-white px-6 py-3 font-black uppercase tracking-wider transition-all transform hover:-translate-y-1 shadow-md flex items-center justify-center gap-2 text-sm"
                      >
                        <Globe className="w-4 h-4" />
                        <span>View Live</span>
                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </a>
                      <a
                        href={project.githubUrl}
                        className="w-12 h-12 bg-slate-900 text-white flex-shrink-0 flex items-center justify-center hover:bg-orange-500 transition-all transform hover:rotate-12"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </>
  );
};


// Demo Component
const ProjectsDemo = ({activeTemplate,portfolioData}) => {
  const mockProjects = portfolioData.projects;
  console.log(mockProjects)
  // const mockProjects = [
  //   {
  //     title: "E-Commerce Platform",
  //     description: "A full-stack e-commerce solution with payment integration, real-time inventory management, and admin dashboard.",
  //     image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop",
  //     tech: ["React", "Node.js", "MongoDB", "Stripe"],
  //     year: "2024",
  //     featured: true,
  //     liveUrl: "#",
  //     githubUrl: "#",
  //     views: "3.2k",
  //     stars: "156"
  //   },
  //   {
  //     title: "AI Chat Application",
  //     description: "Real-time chat app powered by AI for smart responses and sentiment analysis.",
  //     image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800&h=600&fit=crop",
  //     tech: ["Python", "FastAPI", "React", "OpenAI"],
  //     year: "2024",
  //     featured: false,
  //     liveUrl: "#",
  //     githubUrl: "#",
  //     views: "2.8k",
  //     stars: "89"
  //   },
  //   {
  //     title: "Portfolio Builder",
  //     description: "Drag-and-drop portfolio builder with customizable templates and themes.",
  //     image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
  //     tech: ["Next.js", "TypeScript", "Tailwind"],
  //     year: "2023",
  //     featured: false,
  //     liveUrl: "#",
  //     githubUrl: "#",
  //     views: "1.9k",
  //     stars: "67"
  //   },
  //   {
  //     title: "Fitness Tracker",
  //     description: "Mobile-first fitness tracking app with workout plans and progress analytics.",
  //     image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=600&fit=crop",
  //     tech: ["React Native", "Firebase", "Redux"],
  //     year: "2023",
  //     featured: true,
  //     liveUrl: "#",
  //     githubUrl: "#",
  //     views: "2.1k",
  //     stars: "94"
  //   },
  //   {
  //     title: "Task Manager Pro",
  //     description: "Collaborative task management tool with team features and integrations.",
  //     image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&h=600&fit=crop",
  //     tech: ["Vue.js", "Express", "PostgreSQL"],
  //     year: "2023",
  //     featured: false,
  //     liveUrl: "#",
  //     githubUrl: "#",
  //     views: "1.5k",
  //     stars: "45"
  //   },
  //   {
  //     title: "Weather Dashboard",
  //     description: "Beautiful weather app with forecasts, maps, and location-based alerts.",
  //     image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800&h=600&fit=crop",
  //     tech: ["React", "Weather API", "Mapbox"],
  //     year: "2023",
  //     featured: false,
  //     liveUrl: "#",
  //     githubUrl: "#",
  //     views: "1.2k",
  //     stars: "38"
  //   }
  // ];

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
      {activeTemplate === 1 && <ProjectsTemplate1 projects={mockProjects} />}
      {activeTemplate === 2 && <ProjectsTemplate2 projects={mockProjects} />}
      {activeTemplate === 3 && <ProjectsTemplate3 projects={mockProjects} />}
      {activeTemplate === 4 && <ProjectsTemplate4 projects={mockProjects} />}
      {activeTemplate === 5 && <ProjectsTemplate5 projects={mockProjects} />}
      {activeTemplate === 6 && <ProjectsTemplate6 projects={mockProjects} />}
      {activeTemplate === 7 && <ProjectsTemplate7 projects={mockProjects} />}
      {activeTemplate === 8 && <ProjectsTemplate8 projects={mockProjects} />}
    </div>
  );
};

export default ProjectsDemo;