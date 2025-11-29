import React, { useState } from 'react';
import { Download, User, Sparkles, Terminal, Zap, Award, Target, Lightbulb, Rocket, Heart, Code, Briefcase } from 'lucide-react';

// About Template 1: Gradient Split (matches HeroTemplate1)
const AboutTemplate1 = () => {
  return (
    <div className="min-h-screen w-full bg-slate-950 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 bg-purple-500/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-purple-500/30">
            <Sparkles className="w-4 h-4 text-purple-300" />
            <span className="text-purple-200 text-sm font-medium">Get To Know Me</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-bold text-white mb-4">
            About Me
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl">
            Passionate developer crafting digital experiences
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Main Content */}
          <div className="bg-gradient-to-br from-purple-900/50 via-slate-900/50 to-slate-950/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
            <h3 className="text-3xl font-bold text-white mb-6">Who I Am</h3>
            
            <div className="space-y-4 text-slate-300 text-lg leading-relaxed mb-8">
              <p>
                Hi! I'm a <span className="text-purple-400 font-semibold">Full Stack Developer</span> with a passion for creating beautiful, functional web applications. I graduated with a degree in Computer Science and have been building digital solutions for over 5 years.
              </p>
              <p>
                My journey in tech started when I built my first website at age 15. Since then, I've been continuously learning and evolving, staying up-to-date with the latest technologies and best practices.
              </p>
              <p>
                When I'm not coding, you can find me contributing to open-source projects, writing technical blogs, or exploring new coffee shops around the city.
              </p>
            </div>

            <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 shadow-lg shadow-purple-500/30">
              <Download className="w-5 h-5" />
              Download Resume
            </button>
          </div>

          {/* Qualities Grid */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-purple-900/50 via-slate-900/50 to-slate-950/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-white mb-6">Core Qualities</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: <Lightbulb className="w-6 h-6" />, label: 'Problem Solver' },
                  { icon: <Rocket className="w-6 h-6" />, label: 'Fast Learner' },
                  { icon: <Target className="w-6 h-6" />, label: 'Detail Oriented' },
                  { icon: <Heart className="w-6 h-6" />, label: 'Team Player' }
                ].map((quality, i) => (
                  <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all">
                    <div className="text-purple-400 mb-2">{quality.icon}</div>
                    <p className="text-white font-medium">{quality.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-900/50 via-slate-900/50 to-slate-950/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-white mb-4">Education</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-lg font-semibold text-purple-300">Bachelor of Computer Science</h4>
                  <p className="text-slate-400">University of Technology</p>
                  <p className="text-slate-500 text-sm">2015 - 2019</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-900/50 via-slate-900/50 to-slate-950/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-white mb-4">What I Do</h3>
              <p className="text-slate-300 leading-relaxed">
                I specialize in building scalable web applications using modern technologies like React, Node.js, and cloud platforms. I love turning complex problems into simple, elegant solutions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// About Template 2: Minimalist Center (matches HeroTemplate2)
const AboutTemplate2 = () => {
  return (
    <div className="min-h-screen w-full bg-white py-20 px-4 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-40"></div>

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-full mb-6">
            <User className="w-4 h-4 text-slate-700" />
            <span className="text-slate-700 text-sm font-medium">About</span>
          </div>
          <h2 className="text-6xl lg:text-7xl font-bold bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent mb-4">
            My Story
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Developer, designer, and lifelong learner
          </p>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-lg border border-slate-200 mb-8">
          <div className="prose prose-lg max-w-none">
            <p className="text-slate-700 text-lg leading-relaxed mb-4">
              Hello! I'm a <span className="font-bold text-slate-900">Full Stack Developer</span> passionate about creating intuitive and impactful digital experiences. With a background in Computer Science from Tech University, I've spent the last 5+ years building web applications that users love.
            </p>
            <p className="text-slate-700 text-lg leading-relaxed mb-4">
              I thrive on challenges and am constantly exploring new technologies to stay at the forefront of web development. My approach combines technical expertise with creative problem-solving to deliver solutions that not only work well but also delight users.
            </p>
            <p className="text-slate-700 text-lg leading-relaxed">
              Beyond coding, I'm passionate about mentoring junior developers, contributing to open-source projects, and staying active in the tech community through meetups and conferences.
            </p>
          </div>
        </div>

        {/* Qualities */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            { icon: <Lightbulb className="w-8 h-8" />, label: 'Problem Solver', desc: 'Creative solutions' },
            { icon: <Rocket className="w-8 h-8" />, label: 'Fast Learner', desc: 'Quick adaptor' },
            { icon: <Award className="w-8 h-8" />, label: 'Quality Driven', desc: 'Excellence focused' },
            { icon: <Heart className="w-8 h-8" />, label: 'Team Player', desc: 'Collaborative' }
          ].map((quality, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200 text-center hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-slate-700">
                {quality.icon}
              </div>
              <h3 className="font-bold text-slate-900 mb-1">{quality.label}</h3>
              <p className="text-sm text-slate-600">{quality.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <button className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-full font-medium transition-all inline-flex items-center gap-2 shadow-lg">
            <Download className="w-5 h-5" />
            Download My Resume
          </button>
        </div>
      </div>
    </div>
  );
};

// About Template 3: Bold Asymmetric (matches HeroTemplate3)
const AboutTemplate3 = () => {
  return (
    <div className="min-h-screen w-full bg-slate-50 py-20 px-4 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-orange-200 to-transparent opacity-30"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-gradient-to-tr from-blue-200 to-transparent opacity-30"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <div className="inline-block bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-semibold mb-6 shadow-lg">
            ⚡ My Journey
          </div>
          <h2 className="text-6xl lg:text-7xl font-black text-slate-900 mb-6 leading-none">
            About<br/>
            <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          <p className="text-2xl text-slate-700 font-semibold">
            Developer, Creator, Problem Solver
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Story */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-xl border-8 border-white">
            <h3 className="text-3xl font-black text-slate-900 mb-6">My Story</h3>
            <div className="space-y-4 text-slate-700 text-lg leading-relaxed">
              <p>
                I'm a <span className="font-black text-orange-500">Full Stack Developer</span> with a passion for building exceptional digital experiences. I graduated from Tech University with a degree in Computer Science and have been crafting web applications ever since.
              </p>
              <p>
                My expertise lies in <span className="font-bold">React, Node.js, and cloud technologies</span>. I love the challenge of transforming complex problems into elegant, user-friendly solutions that make a real impact.
              </p>
              <p>
                What drives me is the opportunity to learn something new every day and to work on projects that push the boundaries of what's possible on the web.
              </p>
            </div>

            <div className="mt-8 pt-8 border-t-4 border-orange-100">
              <h4 className="text-xl font-black text-slate-900 mb-4 uppercase">Education</h4>
              <div className="bg-slate-50 rounded-2xl p-6">
                <h5 className="text-lg font-black text-slate-900">BS in Computer Science</h5>
                <p className="text-slate-700 font-semibold">Tech University • 2015-2019</p>
                <p className="text-slate-600 mt-2">Focus: Software Engineering & Web Development</p>
              </div>
            </div>

            <button className="mt-8 bg-slate-900 hover:bg-orange-500 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-xl flex items-center gap-2">
              <Download className="w-5 h-5" />
              Get My Resume
            </button>
          </div>

          {/* Qualities Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 shadow-xl border-8 border-white">
              <h3 className="text-2xl font-black text-slate-900 mb-6 uppercase">What Defines Me</h3>
              <div className="space-y-4">
                {[
                  { icon: <Lightbulb className="w-6 h-6" />, label: 'Problem Solver', color: 'orange' },
                  { icon: <Rocket className="w-6 h-6" />, label: 'Fast Learner', color: 'pink' },
                  { icon: <Target className="w-6 h-6" />, label: 'Detail Focused', color: 'blue' },
                  { icon: <Heart className="w-6 h-6" />, label: 'Passionate', color: 'orange' }
                ].map((quality, i) => (
                  <div key={i} className="flex items-center gap-4 group">
                    <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-pink-500 rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                      {quality.icon}
                    </div>
                    <span className="font-black text-slate-900">{quality.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-xl border-8 border-white">
              <h3 className="text-xl font-black text-slate-900 mb-4 uppercase">Focus Areas</h3>
              <div className="space-y-2">
                {['Web Development', 'UI/UX Design', 'Cloud Solutions', 'Open Source'].map((area, i) => (
                  <div key={i} className="bg-slate-100 px-4 py-2 rounded-lg font-bold text-slate-700">
                    {area}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// About Template 4: Glassmorphism (matches HeroTemplate4)
const AboutTemplate4 = () => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 py-20 px-4 relative overflow-hidden">
      {/* Animated background shapes */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-white rounded-full blur-3xl opacity-10 animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-yellow-300 rounded-full blur-3xl opacity-10 animate-pulse" style={{animationDelay: '2s'}}></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/30">
            <User className="w-4 h-4 text-white" />
            <span className="text-white text-sm font-medium">About Me</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-bold text-white mb-4">
            Who I Am
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Passionate about technology and innovation
          </p>
        </div>

        {/* Main Content */}
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 md:p-12 mb-8">
          <div className="space-y-6 text-white text-lg leading-relaxed">
            <p>
              Hello! I'm a <span className="font-bold text-yellow-300">Full Stack Developer</span> with a passion for creating elegant solutions to complex problems. With a Computer Science degree and 5+ years of experience, I've had the privilege of working on diverse projects ranging from startups to enterprise applications.
            </p>
            <p>
              My journey in tech began when I built my first website in high school. That spark of curiosity has grown into a career dedicated to continuous learning and pushing the boundaries of what's possible with modern web technologies.
            </p>
            <p>
              I believe in writing clean, maintainable code and creating user experiences that are both functional and delightful. When I'm not coding, I enjoy mentoring aspiring developers and contributing to open-source communities.
            </p>
          </div>

          <div className="mt-8 pt-8 border-t border-white/20">
            <h3 className="text-2xl font-bold text-white mb-4">Education</h3>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
              <h4 className="text-xl font-bold text-white">Bachelor of Science in Computer Science</h4>
              <p className="text-white/80 mt-1">Tech University • Class of 2019</p>
              <p className="text-white/70 text-sm mt-2">Major: Software Engineering | GPA: 3.8/4.0</p>
            </div>
          </div>
        </div>

        {/* Qualities */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            { icon: <Lightbulb className="w-8 h-8" />, label: 'Problem Solver' },
            { icon: <Rocket className="w-8 h-8" />, label: 'Fast Learner' },
            { icon: <Award className="w-8 h-8" />, label: 'Certified Expert' },
            { icon: <Heart className="w-8 h-8" />, label: 'Team Player' }
          ].map((quality, i) => (
            <div key={i} className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 text-center hover:bg-white/15 transition-all">
              <div className="text-white mb-3 flex justify-center">{quality.icon}</div>
              <p className="text-white font-semibold">{quality.label}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <button className="bg-white hover:bg-white/90 text-purple-600 px-8 py-4 rounded-xl font-semibold transition-all inline-flex items-center gap-2 shadow-lg">
            <Download className="w-5 h-5" />
            Download Resume
          </button>
        </div>
      </div>
    </div>
  );
};

// About Template 5: Magazine Style (matches HeroTemplate5)

const AboutTemplate5 = () => {
  return (
    <div className="min-h-screen w-full bg-neutral-50 py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-12 md:mb-16">
          <div className="inline-block bg-black text-white px-4 py-2 text-xs font-bold uppercase tracking-wider mb-6 transform -rotate-1">
            About Me
          </div>
          {/* Responsive font size for the main heading */}
          <h2 className="text-5xl sm:text-7xl lg:text-8xl font-black text-black mb-6 leading-none uppercase">
            My
            <br/>
            <span className="text-transparent" style={{WebkitTextStroke: '2px black'}}>
              Story
            </span>
          </h2>
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="h-1 w-12 sm:w-16 bg-black"></div>
            {/* Responsive font size for the sub-heading */}
            <p className="text-lg sm:text-xl text-neutral-600 font-bold uppercase tracking-wide">
              Developer & Creator
            </p>
          </div>
        </div>

        {/* Grid stacks on mobile, becomes 3-column on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 relative">
            {/* Adjusted inset for smaller screens */}
            <div className="absolute -inset-2 sm:-inset-4 border-8 border-black rounded-2xl"></div>
            {/* Adjusted padding for smaller screens */}
            <div className="relative bg-white rounded-2xl p-6 sm:p-8 shadow-2xl">
              <h3 className="text-2xl sm:text-3xl font-black text-black mb-6 uppercase">Introduction</h3>
              {/* Adjusted font size for smaller screens */}
              <div className="space-y-4 text-neutral-700 text-base sm:text-lg leading-relaxed">
                <p>
                  I'm a <span className="font-black text-black">FULL STACK DEVELOPER</span> specializing in building exceptional digital experiences. With a Computer Science degree from Tech University and over 5 years in the industry, I've honed my skills in creating scalable, user-centric applications.
                </p>
                <p>
                  My expertise spans the entire development stack - from crafting pixel-perfect front-ends with React to building robust backends with Node.js and managing cloud infrastructure. I'm driven by the challenge of solving complex problems with elegant solutions.
                </p>
                <p>
                  Beyond code, I'm passionate about mentoring junior developers, speaking at tech conferences, and contributing to open-source projects that make development more accessible for everyone.
                </p>
              </div>

              <div className="mt-8 pt-8 border-t-4 border-black">
                <h4 className="text-xl sm:text-2xl font-black text-black mb-4 uppercase">Education</h4>
                <div className="bg-neutral-50 p-4 sm:p-6">
                  <h5 className="text-lg sm:text-xl font-black text-black uppercase">BS Computer Science</h5>
                  <p className="text-neutral-700 font-bold uppercase tracking-wide mt-1">Tech University</p>
                  <p className="text-neutral-600 mt-2 text-sm sm:text-base">2015 - 2019 • Graduated with Honors</p>
                </div>
              </div>

              {/* Button is full-width on mobile */}
              <button className="mt-8 bg-black hover:bg-neutral-800 text-white w-full sm:w-auto px-8 py-4 rounded-none font-black uppercase tracking-wide transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center gap-2">
                <Download className="w-5 h-5" />
                Download CV
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-12 lg:space-y-8">
            <div className="relative">
              <div className="absolute -inset-2 sm:-inset-4 border-8 border-black rounded-2xl"></div>
              <div className="relative bg-white rounded-2xl p-6 shadow-2xl">
                <h3 className="text-xl sm:text-2xl font-black text-black mb-6 uppercase">Core Values</h3>
                <div className="space-y-3">
                  {[
                    { icon: <Lightbulb className="w-6 h-6" />, label: 'Problem Solver' },
                    { icon: <Rocket className="w-6 h-6" />, label: 'Fast Learner' },
                    { icon: <Target className="w-6 h-6" />, label: 'Detail Oriented' },
                    { icon: <Heart className="w-6 h-6" />, label: 'Team Player' }
                  ].map((quality, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-black text-white flex items-center justify-center flex-shrink-0">
                        {quality.icon}
                      </div>
                      <span className="font-black text-black uppercase text-sm">{quality.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-2 sm:-inset-4 border-8 border-black rounded-2xl"></div>
              <div className="relative bg-yellow-400 rounded-2xl p-6 shadow-2xl transform rotate-3">
                <h3 className="text-xl sm:text-2xl font-black text-black mb-3 uppercase">Passion</h3>
                <p className="text-black font-bold">
                  Building products that make a real difference in people's lives
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// About Template 6: Animated Gradient (matches HeroTemplate6)
const AboutTemplate6 = () => {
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

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm border border-white/10 px-4 py-2 rounded-full mb-8">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-white/80 text-sm font-medium">About Me</span>
          </div>
          <h2 className="text-6xl sm:text-7xl lg:text-8xl font-black mb-6 leading-tight">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              My Journey
            </span>
          </h2>
          <p className="text-2xl sm:text-3xl text-white/90 max-w-3xl mx-auto font-light">
            From curious beginner to passionate developer
          </p>
        </div>

        {/* Main Content */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 md:p-12 mb-8">
          <div className="space-y-6 text-white/80 text-lg leading-relaxed">
            <p>
              Hey there! I'm a <span className="text-white font-semibold">Full Stack Developer</span> who loves building things that live on the internet. My journey into tech started during my Computer Science degree at Tech University, where I discovered my passion for creating seamless digital experiences.
            </p>
            <p>
              Over the past 5+ years, I've worked on everything from small startup MVPs to large-scale enterprise applications. I specialize in React, Node.js, and modern cloud technologies, but I'm always excited to learn new tools and frameworks.
            </p>
            <p>
              What drives me isn't just writing code - it's solving real problems for real people. I believe the best software is invisible to the user, just working effortlessly to make their lives easier.
            </p>
            <p>
              When I'm not coding, you'll find me contributing to open-source projects, writing technical articles, or exploring the latest developments in AI and web technologies.
            </p>
          </div>

          <div className="mt-8 pt-8 border-t border-white/10">
            <h3 className="text-2xl font-bold text-white mb-4">Education Background</h3>
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <h4 className="text-xl font-bold text-white">BS in Computer Science</h4>
              <p className="text-white/70 mt-1">Tech University • 2015-2019</p>
              <p className="text-white/60 text-sm mt-2">Focus: Software Development & System Design</p>
            </div>
          </div>
        </div>

        {/* Qualities */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            { icon: <Lightbulb className="w-7 h-7" />, label: 'Problem Solver', desc: 'Creative thinking' },
            { icon: <Rocket className="w-7 h-7" />, label: 'Fast Learner', desc: 'Quick adapter' },
            { icon: <Target className="w-7 h-7" />, label: 'Goal Driven', desc: 'Results focused' },
            { icon: <Heart className="w-7 h-7" />, label: 'Passionate', desc: 'Love what I do' }
          ].map((quality, i) => (
            <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 hover:border-purple-500/50 transition-all">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mx-auto mb-4 text-white">
                {quality.icon}
              </div>
              <h3 className="text-white font-bold mb-1">{quality.label}</h3>
              <p className="text-white/60 text-sm">{quality.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-4 rounded-full font-semibold transition-all shadow-lg shadow-purple-500/30 inline-flex items-center gap-2">
            <Download className="w-5 h-5" />
            Download Resume
          </button>
        </div>
      </div>
    </div>
  );
};

// About Template 7: Terminal Style (matches HeroTemplate7)
const AboutTemplate7 = () => {
  return (
    <div className="min-h-screen w-full bg-slate-900 py-12 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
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
              <span className="text-slate-400 text-xs sm:text-sm font-mono">about.sh</span>
            </div>
            {/* Empty div for spacing to keep title centered */}
            <div className="w-12"></div>
          </div>
          
          {/* Terminal Content */}
          <div className="p-4 sm:p-6 md:p-8 font-mono text-sm sm:text-base">
            <div className="mb-6 flex flex-wrap items-center">
              <span className="text-green-400">guest@portfolio</span>
              <span className="text-white">:</span>
              <span className="text-blue-400">~</span>
              <span className="text-white">$ </span>
              <span className="text-white ml-2">./about_me.sh</span>
            </div>
            
            <div className="text-cyan-400 text-sm mb-6 animate-pulse">Loading profile information...</div>

            {/* About Content */}
            <div className="space-y-6">
              <div className="border border-slate-700 rounded-lg p-4 sm:p-6 bg-slate-900/50">
                <div className="flex items-center gap-2 mb-4">
                  <Terminal className="w-5 h-5 text-green-400" />
                  <span className="text-yellow-400 text-sm">Introduction</span>
                </div>
                <div className="space-y-3 text-slate-300 text-sm sm:text-base leading-relaxed break-words">
                  <p>
                    <span className="text-cyan-400">$</span> name: <span className="text-white">Full Stack Developer</span>
                  </p>
                  <p>
                    <span className="text-cyan-400">$</span> education: <span className="text-white">BS Computer Science @ Tech University (2019)</span>
                  </p>
                  <p>
                    <span className="text-cyan-400">$</span> experience: <span className="text-white">5+ years</span>
                  </p>
                  <p className="mt-4">
                    <span className="text-purple-400">description:</span> <span className="text-slate-400">I'm a passionate developer who loves building elegant solutions to complex problems. My journey started with a curiosity about how websites work, and has evolved into a career focused on creating impactful digital experiences.</span>
                  </p>
                </div>
              </div>

              <div className="border border-slate-700 rounded-lg p-4 sm:p-6 bg-slate-900/50">
                <div className="flex items-center gap-2 mb-4">
                  <Code className="w-5 h-5 text-green-400" />
                  <span className="text-yellow-400 text-sm">Core Attributes</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm sm:text-base">
                  {[
                    'Problem Solver',
                    'Fast Learner',
                    'Detail Oriented',
                    'Team Player'
                  ].map((quality, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="text-green-400">✓</span>
                      <span className="text-slate-300">{quality}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-slate-700 rounded-lg p-4 sm:p-6 bg-slate-900/50">
                <div className="flex items-center gap-2 mb-4">
                  <Briefcase className="w-5 h-5 text-green-400" />
                  <span className="text-yellow-400 text-sm">What I Do</span>
                </div>
                <p className="text-slate-400 text-sm sm:text-base leading-relaxed break-words">
                  I specialize in full-stack web development, building scalable applications with React, Node.js, and modern cloud technologies. I'm passionate about writing clean, maintainable code and creating seamless user experiences.
                </p>
              </div>

              <div className="border border-slate-700 rounded-lg p-4 sm:p-6 bg-slate-900/50">
                <div className="flex items-center gap-2 mb-4">
                  <Heart className="w-5 h-5 text-green-400" />
                  <span className="text-yellow-400 text-sm">Passion</span>
                </div>
                <p className="text-slate-400 text-sm sm:text-base leading-relaxed break-words">
                  Beyond coding, I love mentoring junior developers, contributing to open-source projects, and staying at the forefront of emerging technologies. I believe in continuous learning and sharing knowledge with the community.
                </p>
              </div>

              <button className="bg-green-500 hover:bg-green-600 text-slate-900 px-6 py-3 rounded font-semibold transition-all flex items-center gap-2 w-full sm:w-auto justify-center">
                <Download className="w-5 h-5" />
                ./download_resume.sh
              </button>
            </div>
          </div>

          {/* Terminal Footer */}
          <div className="bg-slate-800 border-t border-slate-700 p-4 sm:p-6 font-mono text-sm sm:text-base">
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

// About Template 8: Bold Typography (matches HeroTemplate8)
// const AboutTemplate8 = () => {
//   return (
//     // Adjusted vertical padding for mobile
//     <div className="min-h-screen w-full bg-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
//       {/* Decorative elements: hidden on small screens, adjusted for larger screens */}
//       <div className="hidden md:block absolute top-20 right-20 w-64 h-64 border-4 border-orange-500 rounded-full"></div>
//       <div className="hidden md:block absolute bottom-20 left-20 w-48 h-48 bg-blue-500"></div>
//       <div className="hidden md:block absolute top-1/2 right-1/3 w-32 h-32 bg-yellow-400 rounded-full"></div>

//       <div className="relative z-10 max-w-7xl mx-auto">
//         {/* Section Header */}
//         <div className="mb-12 md:mb-16">
//           <div className="inline-flex items-center gap-2 bg-slate-900 text-white px-4 py-2 mb-8 transform -rotate-2">
//             <Zap className="w-4 h-4 text-yellow-400" />
//             <span className="text-sm font-bold uppercase tracking-wider">About</span>
//           </div>
          
//           {/* Responsive font size for the main heading */}
//           <h2 className="text-6xl sm:text-7xl lg:text-9xl font-black text-slate-900 mb-6 leading-none uppercase">
//             Who<br/>
//             <span className="text-transparent" style={{WebkitTextStroke: '2px black'}}>
//               I Am
//             </span>
//           </h2>
          
//           <div className="flex items-center gap-4 md:gap-6">
//             <div className="h-2 w-16 sm:w-24 bg-orange-500"></div>
//             {/* Responsive font size for the sub-heading */}
//             <p className="text-xl sm:text-2xl lg:text-3xl text-slate-700 font-bold uppercase tracking-wide">
//               Developer & Creator
//             </p>
//           </div>
//         </div>

//         {/* Main grid stacks on mobile/tablet, becomes 3-column on desktop */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
//           {/* Main Content */}
//           <div className="lg:col-span-2">
//             {/* Responsive padding for the main content card */}
//             <div className="bg-white border-4 border-slate-900 p-6 sm:p-8 md:p-12 shadow-lg mb-8">
//               {/* Responsive font size for card header */}
//               <h3 className="text-3xl md:text-4xl font-black text-slate-900 uppercase mb-6">My Story</h3>
//               {/* Responsive font size for paragraph text */}
//               <div className="space-y-6 text-slate-700 text-lg md:text-xl leading-relaxed">
//                 <p>
//                   I'm a <span className="font-black text-slate-900">FULL STACK DEVELOPER</span> with a passion for creating powerful digital experiences. With a Computer Science degree and 5+ years of hands-on experience, I've mastered the art of turning complex ideas into elegant solutions.
//                 </p>
//                 <p>
//                   My expertise spans the complete development spectrum - from pixel-perfect React interfaces to robust Node.js backends and scalable cloud infrastructure. I thrive on challenges that push me to learn and grow.
//                 </p>
//                 <p>
//                   What sets me apart is my relentless focus on quality and user experience. I don't just write code - I craft solutions that make a real difference in people's lives.
//                 </p>
//               </div>

//               <div className="mt-8 pt-8 border-t-4 border-slate-900">
//                 <h4 className="text-2xl font-black text-slate-900 uppercase mb-4">Education</h4>
//                 {/* Responsive padding for education block */}
//                 <div className="bg-slate-50 p-4 sm:p-6 border-4 border-slate-200">
//                   <h5 className="text-xl font-black text-slate-900 uppercase">BS Computer Science</h5>
//                   <p className="text-slate-700 font-bold uppercase mt-1">Tech University • 2015-2019</p>
//                   <p className="text-slate-600 mt-2">Graduated with Honors • GPA: 3.8/4.0</p>
//                 </div>
//               </div>

//               {/* Responsive padding, font size, and full width on mobile */}
//               <button className="mt-8 bg-slate-900 hover:bg-orange-500 text-white w-full sm:w-auto px-8 py-4 md:px-10 md:py-5 font-black uppercase tracking-wider transition-all transform hover:-translate-y-1 shadow-lg flex items-center justify-center gap-3 text-sm md:text-base">
//                 <Download className="w-5 h-5 md:w-6 md:h-6" />
//                 Get Resume
//               </button>
//             </div>
//           </div>

//           {/* Sidebar */}
//           <div className="space-y-8">
//             <div className="bg-white border-4 border-slate-900 p-6 shadow-lg">
//               <h3 className="text-2xl font-black text-slate-900 uppercase mb-6">Core Strengths</h3>
//               <div className="space-y-4">
//                 {[
//                   { icon: <Lightbulb className="w-7 h-7" />, label: 'Problem Solver' },
//                   { icon: <Rocket className="w-7 h-7" />, label: 'Fast Learner' },
//                   { icon: <Target className="w-7 h-7" />, label: 'Detail Focused' },
//                   { icon: <Heart className="w-7 h-7" />, label: 'Passionate' }
//                 ].map((quality, i) => (
//                   <div key={i} className="flex items-center gap-4">
//                     <div className="w-16 h-16 bg-slate-900 text-white flex-shrink-0 flex items-center justify-center hover:bg-orange-500 transition-all transform hover:rotate-12">
//                       {quality.icon}
//                     </div>
//                     {/* Responsive font size for labels */}
//                     <span className="text-base sm:text-lg font-black text-slate-900 uppercase">{quality.label}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div className="bg-orange-500 border-4 border-slate-900 p-6 shadow-lg transform rotate-2">
//               <h3 className="text-2xl font-black text-white uppercase mb-3">What Drives Me</h3>
//               <p className="text-white font-bold">
//                 Building products that solve real problems and make a meaningful impact
//               </p>
//             </div>

//             <div className="bg-white border-4 border-slate-900 p-6 shadow-lg">
//               <h3 className="text-xl font-black text-slate-900 uppercase mb-4">Focus Areas</h3>
//               <div className="space-y-2">
//                 {['Web Dev', 'Cloud Tech', 'UI/UX', 'Open Source'].map((area, i) => (
//                   <div key={i} className="bg-slate-900 text-white px-4 py-2 font-bold uppercase text-sm text-center">
//                     {area}
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

const AboutTemplate8 = () => {
  return (
    // Reduced vertical padding and simplified horizontal padding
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
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider">About</span>
          </div>
          
          {/* Reduced font size for the main heading */}
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-slate-900 mb-4 leading-none uppercase">
            Who<br/>
            <span className="text-transparent" style={{WebkitTextStroke: '1.5px black'}}>
              I Am
            </span>
          </h2>
          
          <div className="flex items-center gap-4">
            <div className="h-1.5 w-16 sm:w-20 bg-orange-500"></div>
            {/* Reduced font size for the sub-heading */}
            <p className="text-lg sm:text-xl lg:text-2xl text-slate-700 font-bold uppercase tracking-wide">
              Developer & Creator
            </p>
          </div>
        </div>

        {/* Main grid with reduced gap */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Reduced padding for the main content card */}
            <div className="bg-white border-2 border-slate-900 p-6 sm:p-8 shadow-lg mb-8">
              {/* Reduced font size for card header */}
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 uppercase mb-5">My Story</h3>
              {/* Reduced font size for paragraph text */}
              <div className="space-y-4 text-slate-700 text-base md:text-lg leading-relaxed">
                <p>
                  I'm a <span className="font-black text-slate-900">FULL STACK DEVELOPER</span> with a passion for creating powerful digital experiences. With a Computer Science degree and 5+ years of hands-on experience, I've mastered the art of turning complex ideas into elegant solutions.
                </p>
                <p>
                  My expertise spans the complete development spectrum - from pixel-perfect React interfaces to robust Node.js backends and scalable cloud infrastructure.
                </p>
                <p>
                  What sets me apart is my relentless focus on quality and user experience. I don't just write code - I craft solutions that make a real difference.
                </p>
              </div>

              {/* <div className="mt-6 pt-6 border-t-2 border-slate-900">
                <h4 className="text-xl font-black text-slate-900 uppercase mb-4">Education</h4> */}
                {/* <div className="bg-slate-50 p-4 border-2 border-slate-200">
                  <h5 className="text-lg font-black text-slate-900 uppercase">BS Computer Science</h5>
                  <p className="text-slate-700 font-bold uppercase mt-1 text-sm">Tech University • 2015-2019</p>
                  <p className="text-slate-600 mt-1 text-sm">Graduated with Honors • GPA: 3.8/4.0</p>
                </div>
              </div> */}

              {/* Reduced padding and font size, maintains full width on mobile */}
              <button className="mt-8 bg-slate-900 hover:bg-orange-500 text-white w-full sm:w-auto px-6 py-3 font-black uppercase tracking-wider transition-all transform hover:-translate-y-1 shadow-md flex items-center justify-center gap-2.5 text-sm">
                <Download className="w-5 h-5" />
                Get Resume
              </button>
            </div>
          </div>

          {/* Sidebar with reduced spacing */}
          <div className="space-y-6">
            <div className="bg-white border-2 border-slate-900 p-5 shadow-lg">
              <h3 className="text-xl font-black text-slate-900 uppercase mb-5">Core Strengths</h3>
              <div className="space-y-3">
                {[
                  { icon: <Lightbulb className="w-6 h-6" />, label: 'Problem Solver' },
                  { icon: <Rocket className="w-6 h-6" />, label: 'Fast Learner' },
                  { icon: <Target className="w-6 h-6" />, label: 'Detail Focused' },
                  { icon: <Heart className="w-6 h-6" />, label: 'Passionate' }
                ].map((quality, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-slate-900 text-white flex-shrink-0 flex items-center justify-center hover:bg-orange-500 transition-all transform hover:rotate-12">
                      {quality.icon}
                    </div>
                    <span className="text-sm sm:text-base font-black text-slate-900 uppercase">{quality.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* <div className="bg-orange-500 border-2 border-slate-900 p-5 shadow-lg transform rotate-2">
              <h3 className="text-xl font-black text-white uppercase mb-2">What Drives Me</h3>
              <p className="text-white font-bold text-sm">
                Building products that solve real problems and make a meaningful impact.
              </p>
            </div> */}

            <div className="bg-white border-2 border-slate-900 p-5 shadow-lg">
              <h3 className="text-lg font-black text-slate-900 uppercase mb-3">Focus Areas</h3>
              <div className="space-y-1.5">
                {['Web Dev', 'Cloud Tech', 'UI/UX', 'Open Source'].map((area, i) => (
                  <div key={i} className="bg-slate-900 text-white px-3 py-1.5 font-bold uppercase text-xs text-center">
                    {area}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Demo Component
const AboutDemo = ({activeTemplate}) => {
//   const [activeTemplate, setActiveTemplate] = useState(1);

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
      {activeTemplate === 1 && <AboutTemplate1 />}
      {activeTemplate === 2 && <AboutTemplate2 />}
      {activeTemplate === 3 && <AboutTemplate3 />}
      {activeTemplate === 4 && <AboutTemplate4 />}
      {activeTemplate === 5 && <AboutTemplate5 />}
      {activeTemplate === 6 && <AboutTemplate6 />}
      {activeTemplate === 7 && <AboutTemplate7 />}
      {activeTemplate === 8 && <AboutTemplate8 />}
    </div>
  );
};

export default AboutDemo;