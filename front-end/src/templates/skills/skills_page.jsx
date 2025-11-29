import React, { useState } from 'react';
import { Code, Palette, Database, Zap, Sparkles, Terminal, Globe, Layers, Wrench, Rocket } from 'lucide-react';

// Skills Template 1: Gradient Cards (matches HeroTemplate1)
const SkillsTemplate1 = ({ skills }) => {
  return (
    // Add responsive padding
    <div className="min-h-screen w-full bg-slate-950 py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header - Centered on mobile, left-aligned on desktop */}
        <div className="mb-12 md:mb-16 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-purple-500/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-purple-500/30">
            <Sparkles className="w-4 h-4 text-purple-300" />
            <span className="text-purple-200 text-sm font-medium">Expertise</span>
          </div>
          {/* Responsive Typography */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            Skills & Tools
          </h2>
          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto lg:mx-0">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        {/* Skills Grid - Stacks on mobile, 2 cols on md, 3 on lg */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((category, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-purple-900/50 via-slate-900/50 to-slate-950/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6 sm:p-8 hover:border-purple-500/40 transition-all duration-300 h-full"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-pink-600/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="w-14 h-14 bg-purple-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-purple-500/30">
                  {/* {category.icon} */}
                   <Code className="w-6 h-6" />
                </div>
                
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 group-hover:text-purple-400 transition-colors">
                  {category.title}
                </h3>
                
                <div className="flex flex-wrap gap-2">
                  {category.items.map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-2 bg-white/5 text-slate-300 rounded-lg text-sm font-medium border border-white/10 hover:bg-white/10 hover:border-purple-500/30 transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Skills Template 2: Minimalist Pills (matches HeroTemplate2)
const SkillsTemplate2 = ({ skills }) => {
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
            <Wrench className="w-4 h-4 text-slate-700" />
            <span className="text-slate-700 text-sm font-medium">What I Do</span>
          </div>
          {/* Responsive Typography */}
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent mb-4">
            Skills
          </h2>
          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto">
            My technical toolkit and areas of expertise
          </p>
        </div>

        {/* Skills Grid - Stacks on mobile, 2 cols on md, 3 on lg */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((category, index) => (
            <div
              key={index}
              className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200 h-full"
            >
              <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-6">
                {/* {category.icon} */}
                 <Code className="w-6 h-6" />
              </div>
              
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-6">
                {category.title}
              </h3>
              
              <div className="flex flex-wrap gap-2">
                {category.items.map((skill, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full text-sm font-medium transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};


// Skills Template 3: Bold Blocks (matches HeroTemplate3)
const SkillsTemplate3 = ({ skills }) => {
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
            ⚡ My Arsenal
          </div>
          {/* Responsive Typography */}
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-slate-900 mb-6 leading-tight">
            Tech<br/>
            <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
              Stack
            </span>
          </h2>
          <p className="text-xl sm:text-2xl text-slate-700 font-semibold">
            Tools & Technologies I Master
          </p>
        </div>

        {/* Skills Grid - Stacks on mobile, 2 columns on medium+ screens */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-8">
          {skills.map((category, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border-8 border-white h-full"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-pink-500 rounded-2xl flex items-center justify-center text-white flex-shrink-0">
                  {/* {category.icon} */}
                   <Code className="w-6 h-6" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900">
                  {category.title}
                </h3>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {category.items.map((skill, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-900 text-slate-700 hover:text-white rounded-xl text-sm font-medium transition-all shadow-md cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Skills Template 4: Glassmorphism (matches HeroTemplate4)
const SkillsTemplate4 = ({ skills }) => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 py-20 px-4 relative overflow-hidden">
      {/* Animated background shapes */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-white rounded-full blur-3xl opacity-10 animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-yellow-300 rounded-full blur-3xl opacity-10 animate-pulse" style={{animationDelay: '2s'}}></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/30">
            <Zap className="w-4 h-4 text-white" />
            <span className="text-white text-sm font-medium">Core Competencies</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-bold text-white mb-4">
            Expertise
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Professional skills and technologies
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((category, index) => (
            <div
              key={index}
              className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 hover:bg-white/15 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-6 text-white border border-white/30">
                 <Code className="w-6 h-6" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-6">
                {category.title}
              </h3>
              
              <div className="flex flex-wrap gap-2">
                {category.items.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-2 bg-white/10 text-white text-sm font-medium rounded-full border border-white/20 hover:bg-white/20 transition-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Skills Template 5: Magazine Style (matches HeroTemplate5)
const SkillsTemplate5 = ({ skills }) => {
  return (
    // Add responsive padding for better spacing on all screen sizes
    <div className="min-h-screen w-full bg-neutral-50 py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header - Centered on mobile, left-aligned on larger screens */}
        <div className="mb-12 md:mb-16 text-center lg:text-left">
          <div className="inline-block bg-black text-white px-4 py-2 text-xs font-bold uppercase tracking-wider mb-6 transform -rotate-1">
            Technical Skills
          </div>
          {/* Responsive font size for the main heading */}
          <h2 className="text-6xl sm:text-7xl lg:text-8xl font-black text-black mb-6 leading-none uppercase">
            What I
            <br/>
            <span className="text-transparent" style={{WebkitTextStroke: '2px black'}}>
              Know
            </span>
          </h2>
          {/* Responsive alignment for the subtitle */}
          <div className="flex items-center gap-4 sm:gap-6 justify-center lg:justify-start">
            <div className="h-1 w-16 bg-black"></div>
            <p className="text-lg sm:text-xl text-neutral-600 font-bold uppercase tracking-wide">
              Tech & Tools
            </p>
          </div>
        </div>

        {/* Skills Grid - Stacks to a single column on mobile */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-10">
          {skills.map((category, index) => (
            <div key={index} className="relative">
              {/* Border effect with responsive inset and thickness */}
              <div className="absolute -inset-2 md:-inset-4 border-4 md:border-8 border-black rounded-2xl"></div>
              
              <div className="relative bg-white rounded-2xl p-6 sm:p-8 shadow-2xl h-full">
                {/* Responsive icon and title */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-black text-white flex items-center justify-center flex-shrink-0">
                    {/* {category.icon} */}
                     <Code className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-black uppercase">
                    {category.title}
                  </h3>
                </div>
                
                {/* Skill tags will wrap naturally */}
                <div className="flex flex-wrap gap-3">
                  {category.items.map((skill, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 bg-black hover:bg-yellow-400 text-white hover:text-black font-bold uppercase text-xs transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
// Skills Template 6: Animated Gradient (matches HeroTemplate6)
const SkillsTemplate6 = ({ skills }) => {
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
            <span className="text-white/80 text-sm font-medium">Technical Abilities</span>
          </div>
          <h2 className="text-6xl sm:text-7xl lg:text-8xl font-black mb-6 leading-tight">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              Skills
            </span>
          </h2>
          <p className="text-2xl sm:text-3xl text-white/90 max-w-3xl mx-auto font-light">
            Tools and technologies I excel at
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((category, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:border-purple-500/50 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-6 text-white">
                {/* {category.icon} */}
                 <Code className="w-6 h-6" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-6">
                {category.title}
              </h3>
              
              <div className="flex flex-wrap gap-2">
                {category.items.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-2 bg-white/5 text-white/80 rounded-full text-sm font-medium border border-white/10 hover:border-purple-500/50 hover:bg-white/10 transition-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Skills Template 7: Terminal Style (matches HeroTemplate7)
// const SkillsTemplate7 = ({ skills }) => {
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
//               <span className="text-slate-400 text-sm font-mono">skills.sh</span>
//             </div>
//           </div>
          
//           <div className="p-6 font-mono">
//             <div className="mb-4">
//               <span className="text-green-400">guest@portfolio</span>
//               <span className="text-white">:</span>
//               <span className="text-blue-400">~</span>
//               <span className="text-white">$ </span>
//               <span className="text-white">./list_skills.sh</span>
//             </div>
//             <div className="text-cyan-400 text-sm mb-4">Analyzing skill set...</div>
//           </div>
//         </div>

//         {/* Skills Grid */}
//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
//           {skills.map((category, index) => (
//             <div
//               key={index}
//               className="bg-slate-800 rounded-lg border border-slate-700 p-6 font-mono hover:border-green-500/50 transition-all"
//             >
//               <div className="flex items-center gap-3 mb-4">
//                 <Terminal className="w-5 h-5 text-green-400" />
//                 <h3 className="text-lg font-bold text-white">
//                   {category.title}
//                 </h3>
//               </div>
              
//               <div className="space-y-2">
//                 {category.items.map((skill, i) => (
//                   <div key={i} className="flex items-center gap-2">
//                     <span className="text-cyan-400">$</span>
//                     <span className="text-slate-300 text-sm">{skill}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Terminal Footer */}
//         <div className="bg-slate-800 rounded-b-lg shadow-2xl border border-slate-700 border-t-0 p-6 mt-0 font-mono">
//           <div>
//             <span className="text-green-400">guest@portfolio</span>
//             <span className="text-white">:</span>
//             <span className="text-blue-400">~</span>
//             <span className="text-white">$ </span>
//             <span className="text-white animate-pulse">_</span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };
const SkillsTemplate7 = ({ skills }) => {
  return (
    // Use responsive vertical padding
    <div className="min-h-screen w-full bg-slate-900 py-12 sm:py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Main Terminal Window */}
        <div className="bg-slate-800 rounded-lg shadow-2xl border border-slate-700 overflow-hidden">
          {/* Terminal Header */}
          <div className="bg-slate-700 px-4 py-3 flex items-center gap-2 border-b border-slate-600">
            <div className="flex gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>
            <div className="flex-1 text-center">
              <span className="text-slate-400 text-sm font-mono">skills.sh</span>
            </div>
          </div>
          
          {/* Terminal Content Area */}
          <div className="p-4 sm:p-6 font-mono">
            <div className="mb-4">
              <span className="text-green-400">guest@portfolio</span>
              <span className="text-white">:</span>
              <span className="text-blue-400">~</span>
              <span className="text-white">$ </span>
              <span className="text-white">./list_skills.sh</span>
            </div>
            <div className="text-cyan-400 text-sm mb-6">Analyzing skill set...</div>

            {/* Responsive Skills Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {skills.map((category, index) => (
                <div
                  key={index}
                  // Use responsive padding inside cards
                  className="bg-slate-900/50 rounded-lg border border-slate-700 p-4 sm:p-5 hover:border-green-500/50 transition-all"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <Terminal className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <h3 className="text-md sm:text-lg font-bold text-white">
                      {category.title}
                    </h3>
                  </div>
                  
                  <div className="space-y-2">
                    {category.items.map((skill, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <span className="text-cyan-400 text-sm">$</span>
                        <span className="text-slate-300 text-sm">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Terminal Footer */}
          <div className="bg-slate-800 border-t border-slate-700 p-4 sm:p-6 font-mono">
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


// Skills Template 8: Bold Typography (matches HeroTemplate8)
const SkillsTemplate8 = ({ skills }) => {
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
                      <span className="text-xs sm:text-sm font-bold uppercase tracking-wider">Skills</span>
                    </div>
                    
                    {/* Reduced font size for the main heading */}
                    <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-slate-900 mb-4 leading-none uppercase">
                      My<br/>
                      <span className="text-transparent" style={{WebkitTextStroke: '1.5px black'}}>
                        Skills
                      </span>
                    </h2>
                    
    
                    <div className="flex items-center gap-4">
                      <div className="h-1.5 w-16 sm:w-20 bg-orange-500"></div>
                        {/* Reduced font size for the sub-heading */}
                          <p className="text-lg sm:text-xl lg:text-2xl text-slate-700 font-bold uppercase tracking-wide">
                            Professional Skills
                          </p>
                     </div>
                   </div>
{/* Skills Grid */}
        <div className="space-y-1">
          {skills.map((category, index) => (
            <div key={index}>
              {/* Responsive Category Header */}
              <div className="flex flex-row sm:flex-row items-start sm:items-center gap-4 sm:gap-4 mb-4">
                <div className="w-12 h-12 sm:w-12 sm:h-12 bg-slate-900 text-white flex-shrink-0 flex items-center justify-center hover:bg-orange-500 transition-all transform hover:rotate-12">
                  {/* Render the icon component passed in the data */}
                  {/* {category.icon} */}
                   <Code className="w-6 h-6" />
                </div>
                <h3 className="text-2xl sm:text-2xl lg:text-5xl font-black text-slate-900 uppercase">
                  {category.title}
                </h3>
              </div>
              
              {/* Responsive Skill Tags */}
              <div className="flex flex-wrap gap-3 sm:gap-4">
                {category.items.map((skill, i) => (
                  <span
                    key={i}
                    className="px-5 py-2.5 sm:px-6 sm:py-3 bg-slate-900 hover:bg-orange-500 text-white font-black uppercase tracking-wider transition-all transform hover:-translate-y-1 shadow-lg text-xs sm:text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Separator */}
              {index < skills.length - 1 && (
                <div className="h-px w-full bg-slate-200 mt-10 sm:mt-12"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};


// Demo Component
const SkillsDemo = ({activeTemplate,portfolioData}) => {
  
  const mockSkills = portfolioData.skills.categories;
  console.log(mockSkills)
   
  // const mockSkills = [
  //   {
  //     title: "Frontend",
  //     icon: <Code className="w-6 h-6" />,
  //     items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js", "Angular"]
  //   },
  //   {
  //     title: "Backend",
  //     icon: <Database className="w-6 h-6" />,
  //     items: ["Node.js", "Python", "Express", "MongoDB", "PostgreSQL", "Redis"]
  //   },
  //   {
  //     title: "Design",
  //     icon: <Palette className="w-6 h-6" />,
  //     items: ["Figma", "Adobe XD", "Photoshop", "Illustrator", "UI/UX", "Prototyping"]
  //   },
  //   {
  //     title: "DevOps",
  //     icon: <Rocket className="w-6 h-6" />,
  //     items: ["Docker", "AWS", "CI/CD", "Kubernetes", "GitHub Actions", "Vercel"]
  //   },
  //   {
  //     title: "Mobile",
  //     icon: <Globe className="w-6 h-6" />,
  //     items: ["React Native", "Flutter", "iOS", "Android", "PWA", "Expo"]
  //   },
  //   {
  //     title: "Tools",
  //     icon: <Wrench className="w-6 h-6" />,
  //     items: ["Git", "VS Code", "Postman", "Jira", "Slack", "Notion"]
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
      {activeTemplate === 1 && <SkillsTemplate1 skills={mockSkills} />}
      {activeTemplate === 2 && <SkillsTemplate2 skills={mockSkills} />}
      {activeTemplate === 3 && <SkillsTemplate3 skills={mockSkills} />}
      {activeTemplate === 4 && <SkillsTemplate4 skills={mockSkills} />}
      {activeTemplate === 5 && <SkillsTemplate5 skills={mockSkills} />}
      {activeTemplate === 6 && <SkillsTemplate6 skills={mockSkills} />}
      {activeTemplate === 7 && <SkillsTemplate7 skills={mockSkills} />}
      {activeTemplate === 8 && <SkillsTemplate8 skills={mockSkills} />}
    </div>
  );
};

export default SkillsDemo;