import React, { useState } from 'react';
import { Github, Linkedin,Rocket, Globe, Mail, Download, MapPin, Coffee, Star, Zap,Terminal,Code2, Heart,Sparkles ,Code,Briefcase,ArrowRight} from 'lucide-react';

// Template 1: Gradient Split Screen
const HeroTemplate1 = ({ data }) => {
  return (
    // Use min-h-screen to allow content to grow on mobile, especially in the text section.
    <div className="min-h-screen w-full flex flex-col lg:flex-row overflow-hidden bg-slate-950">
      
      {/* Left Side - Dark with Gradient */}
      <div className="lg:w-1/2 flex items-center justify-center p-8 sm:p-12 relative overflow-hidden bg-gradient-to-br from-purple-900 via-slate-900 to-slate-950">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIi8+PC9nPjwvc3ZnPg==')] opacity-20"></div>
        
        {/* Content is centered on mobile, left-aligned on desktop */}
        <div className="relative z-10 max-w-md w-full text-center lg:text-left py-12 lg:py-0">
          <div className="inline-flex items-center gap-2 bg-purple-500/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-purple-500/30">
            <Sparkles className="w-4 h-4 text-purple-300" />
            <span className="text-purple-200 text-sm font-medium">Available for Work</span>
          </div>
          
          {/* Responsive Typography */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
            {data.fullName}
          </h1>
          
          <p className="text-lg sm:text-xl text-purple-300 mb-6 font-light">
            {data.tagline}
          </p>
          
          <p className="text-slate-300 text-base leading-relaxed mb-8">
            {data.intro}
          </p>
          
          {/* Buttons stack on mobile, row on larger screens */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8 justify-center lg:justify-start">
            <button className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 shadow-lg shadow-purple-500/30">
              View Projects <ArrowRight className="w-4 h-4" />
            </button>
            <button className="w-full sm:w-auto bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white px-6 py-3 rounded-lg font-medium transition-all border border-white/20">
              Contact Me
            </button>
          </div>
          
          {/* Social links centered on mobile */}
          <div className="flex gap-4 justify-center lg:justify-start">
            <a href="#" className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-white/20 transition-all border border-white/20">
              <Github className="w-5 h-5 text-white" />
            </a>
            <a href="#" className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-white/20 transition-all border border-white/20">
              <Linkedin className="w-5 h-5 text-white" />
            </a>
            <a href="#" className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-white/20 transition-all border border-white/20">
              <Mail className="w-5 h-5 text-white" />
            </a>
          </div>
        </div>
      </div>
      
      {/* Right Side - Image */}
      <div className="lg:w-1/2 bg-slate-900 flex items-center justify-center p-8 sm:p-12 order-first lg:order-last">
        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl blur-2xl opacity-30"></div>
          {/* Responsive image size */}
          <img
            src={data.photo}
            alt={data.fullName}
            className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-3xl object-cover shadow-2xl"
          />
        </div>
      </div>
    </div>
  );
};

// Template 2: Minimalist Center Focus
const HeroTemplate2 = ({ data }) => {
  return (
    // Use min-h-screen to allow content to grow on mobile
    <div className="min-h-screen w-full flex items-center justify-center bg-white relative overflow-hidden py-16 px-4 sm:px-6 lg:px-8">
      {/* Animated background elements */}
      <div className="absolute top-10 left-10 w-48 h-48 sm:w-72 sm:h-72 bg-blue-100 rounded-full blur-3xl opacity-40 animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-64 h-64 sm:w-96 sm:h-96 bg-purple-100 rounded-full blur-3xl opacity-40 animate-pulse" style={{animationDelay: '1s'}}></div>
      
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className="mb-8 relative inline-block">
          <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur opacity-20"></div>
          {/* Responsive image size */}
          <img
            src={data.photo}
            alt={data.fullName}
            className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full object-cover border-4 border-white shadow-xl"
          />
          <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white"></div>
        </div>
        
        <div className="inline-flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-full mb-6">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-slate-700 text-sm font-medium">Open to opportunities</span>
        </div>
        
        {/* Responsive Typography */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent mb-4">
          {data.fullName}
        </h1>
        
        <p className="text-xl sm:text-2xl text-slate-600 mb-6 font-light">
          {data.tagline}
        </p>
        
        <p className="text-slate-500 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-10">
          {data.intro}
        </p>
        
        {/* Buttons stack on small screens, row on medium+ */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <button className="w-full sm:w-auto group bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-full font-medium transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl">
            <Code className="w-5 h-5" />
            Explore Work
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="w-full sm:w-auto group bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-full font-medium transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl">
            <Briefcase className="w-5 h-5" />
            Hire Me
          </button>
        </div>
        
        <div className="flex gap-6 justify-center">
          <a href="#" className="text-slate-400 hover:text-slate-900 transition-colors">
            <Github className="w-6 h-6" />
          </a>
          <a href="#" className="text-slate-400 hover:text-slate-900 transition-colors">
            <Linkedin className="w-6 h-6" />
          </a>
          <a href="#" className="text-slate-400 hover:text-slate-900 transition-colors">
            <Mail className="w-6 h-6" />
          </a>
        </div>
      </div>
    </div>
  );
};

// Template 3: Bold Asymmetric Layout
const HeroTemplate3 = ({ data }) => {
  return (
    // Use min-h-screen to allow content to grow, especially on mobile
    <div className="min-h-screen w-full bg-slate-50 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-orange-200 to-transparent opacity-30"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-gradient-to-tr from-blue-200 to-transparent opacity-30"></div>
      
      {/* Main container with responsive padding */}
      <div className="container mx-auto px-4 sm:px-8 py-16 sm:py-20 flex items-center min-h-screen">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-12 items-center w-full max-w-7xl mx-auto">
          
          {/* Left Content - Centered on mobile, left-aligned on desktop */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <div className="inline-block bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-semibold mb-6 shadow-lg">
              ⚡ Creative Developer
            </div>
            
            {/* Responsive Typography */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-slate-900 mb-6 leading-tight">
              Hi, I'm<br/>
              <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                {data.fullName.split(' ')[0]}
              </span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-slate-700 font-semibold mb-4">
              {data.tagline}
            </p>
            
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
              {data.intro}
            </p>
            
            {/* Buttons stack on mobile, row on larger screens */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8 justify-center lg:justify-start">
              <button className="w-full sm:w-auto group bg-slate-900 hover:bg-orange-500 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                See My Work
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="w-full sm:w-auto group bg-slate-900 hover:bg-orange-500 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                Let's Talk
              </button>
            </div>
            
            {/* Social links centered on mobile */}
            <div className="flex gap-4 justify-center lg:justify-start">
              <a href="#" className="w-12 h-12 bg-white rounded-xl flex items-center justify-center hover:bg-slate-900 hover:text-white transition-all shadow-md border border-slate-200">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 bg-white rounded-xl flex items-center justify-center hover:bg-slate-900 hover:text-white transition-all shadow-md border border-slate-200">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 bg-white rounded-xl flex items-center justify-center hover:bg-slate-900 hover:text-white transition-all shadow-md border border-slate-200">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          {/* Right Image - Centered on mobile */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative">
              {/* Responsive decorative elements */}
              <div className="absolute -inset-4 lg:-inset-8 bg-gradient-to-r from-orange-400 to-pink-400 rounded-3xl blur-2xl opacity-20"></div>
              <div className="absolute top-0 right-0 w-16 h-16 lg:w-24 lg:h-24 bg-orange-500 rounded-full -z-10"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 lg:w-32 lg:h-32 bg-blue-500 rounded-full -z-10"></div>
              <img
                src={data.photo}
                alt={data.fullName}
                className="relative w-72 h-72 lg:w-96 lg:h-96 rounded-3xl object-cover shadow-2xl border-8 border-white"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Template 4: Glassmorphism Hero
const HeroTemplate4 = ({ data }) => {
  return (
    // Use min-h-screen to ensure it fills the viewport, especially on mobile
    <div className="min-h-screen w-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background shapes */}
      <div className="absolute top-10 left-10 w-48 h-48 sm:w-64 sm:h-64 bg-white rounded-full blur-3xl opacity-10 animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-64 h-64 sm:w-96 sm:h-96 bg-yellow-300 rounded-full blur-3xl opacity-10 animate-pulse" style={{animationDelay: '2s'}}></div>
      <div className="absolute top-1/2 left-1/2 w-56 h-56 sm:w-80 sm:h-80 bg-blue-300 rounded-full blur-3xl opacity-10 animate-pulse" style={{animationDelay: '1s'}}></div>
      
      {/* Responsive Glassmorphism Card */}
      <div className="relative backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl shadow-2xl max-w-4xl w-full p-6 sm:p-8 lg:p-12">
        {/* Layout stacks on mobile, becomes grid on desktop */}
        <div className="flex flex-col lg:grid lg:grid-cols-3 gap-8 items-center text-center lg:text-left">
          
          {/* Profile Image Section */}
          <div className="lg:col-span-1 flex flex-col items-center">
            <div className="relative mb-6">
              <div className="absolute -inset-4 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full blur-xl opacity-50"></div>
              {/* Responsive Image Size */}
              <img
                src={data.photo}
                alt={data.fullName}
                className="relative w-36 h-36 sm:w-48 sm:h-48 rounded-full object-cover border-4 border-white/30 shadow-xl"
              />
              <div className="absolute bottom-1 right-1 sm:bottom-2 sm:right-2 w-5 h-5 sm:w-6 sm:h-6 bg-green-400 rounded-full border-2 sm:border-4 border-white shadow-lg"></div>
            </div>
            
            <div className="flex gap-3 mb-4">
              <a href="#" className="w-11 h-11 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white/30 transition-all border border-white/30 hover:scale-110 transform">
                <Github className="w-5 h-5 text-white" />
              </a>
              <a href="#" className="w-11 h-11 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white/30 transition-all border border-white/30 hover:scale-110 transform">
                <Linkedin className="w-5 h-5 text-white" />
              </a>
              <a href="#" className="w-11 h-11 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white/30 transition-all border border-white/30 hover:scale-110 transform">
                <Mail className="w-5 h-5 text-white" />
              </a>
            </div>
            
            <div className="flex items-center gap-2 text-white/80 text-sm">
              <MapPin className="w-4 h-4" />
              <span>San Francisco, CA</span>
            </div>
          </div>
          
          {/* Content Section */}
          <div className="lg:col-span-2">
            {/* Badges centered on mobile, left-aligned on desktop */}
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-4">
              <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-xs font-semibold border border-white/30">
                Available
              </span>
              <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-xs font-semibold border border-white/30 flex items-center gap-1">
                <Star className="w-3 h-3" /> Top Rated
              </span>
            </div>
            
            {/* Responsive Typography */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-3 leading-tight">
              {data.fullName}
            </h1>
            <p className="text-xl sm:text-2xl text-white/90 mb-6 font-light">
              {data.tagline}
            </p>
            <p className="text-white/80 text-base leading-relaxed mb-8">
              {data.intro}
            </p>
            
            {/* Buttons stack on mobile, row on larger screens */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <button className="w-full sm:w-auto group bg-white hover:bg-white/90 text-purple-600 px-6 py-3 rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                <Coffee className="w-5 h-5" />
                Let's Connect
              </button>
              <button className="w-full sm:w-auto bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white px-6 py-3 rounded-xl font-semibold transition-all border border-white/30 flex items-center justify-center gap-2">
                {/* <Download className="w-5 h-5" /> */}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                See My Work
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Template 5: Magazine Style Hero
const HeroTemplate5 = ({ data }) => {
  return (
    // Use min-h-screen to allow content to grow, and add responsive padding
    <div className="min-h-screen w-full bg-neutral-50 flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-12 gap-12 items-center w-full max-w-7xl">
        
        {/* Left - Large Image (with responsive adjustments) */}
        <div className="lg:col-span-5 order-2 lg:order-1">
          <div className="relative mx-auto max-w-sm lg:max-w-none">
            {/* Responsive border offset */}
            <div className="absolute -top-4 -left-4 lg:-top-8 lg:-left-8 w-full h-full border-8 border-black rounded-2xl"></div>
            <img
              src={data.photo}
              alt={data.fullName}
              // Responsive image height
              className="relative w-full h-[400px] sm:h-[500px] object-cover rounded-2xl shadow-2xl"
            />
            
            {/* Floating badge with responsive offsets and font sizes */}
            <div className="absolute -bottom-4 -right-4 lg:-bottom-6 lg:-right-6 bg-yellow-400 text-black px-5 py-3 lg:px-6 lg:py-4 rounded-2xl shadow-xl rotate-3 border-4 border-black">
              <p className="font-black text-xl lg:text-2xl">5+</p>
              <p className="text-xs lg:text-sm font-bold">Years Exp</p>
            </div>
          </div>
        </div>
        
        {/* Right - Content (with responsive text alignment and sizing) */}
        <div className="lg:col-span-7 order-1 lg:order-2 text-center lg:text-left">
          <div className="inline-block bg-black text-white px-4 py-2 text-xs font-bold uppercase tracking-wider mb-6 transform -rotate-1">
            Featured Developer
          </div>
          
          {/* Responsive heading */}
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-black mb-4 leading-none uppercase">
            {data.fullName.split(' ')[0]}
            <br/>
            <span className="text-transparent" style={{WebkitTextStroke: '2px black'}}>
              {data.fullName.split(' ').slice(1).join(' ')}
            </span>
          </h1>
          
          {/* Centered on mobile, left-aligned on desktop */}
          <div className="flex items-center justify-center lg:justify-start gap-4 mb-6">
            <div className="h-1 w-16 bg-black"></div>
            <p className="text-lg sm:text-xl text-neutral-600 font-bold uppercase tracking-wide">
              {data.tagline}
            </p>
          </div>
          
          {/* Centered on mobile, left-aligned on desktop */}
          <p className="text-neutral-700 text-base sm:text-lg leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
            {data.intro}
          </p>
          
          {/* Buttons stack on mobile, row on larger screens */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8 justify-center lg:justify-start">
            <button className="w-full sm:w-auto bg-black hover:bg-neutral-800 text-white px-8 py-4 font-bold uppercase tracking-wide transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              View Portfolio
            </button>
            <button className="w-full sm:w-auto bg-white hover:bg-neutral-100 text-black px-8 py-4 font-bold uppercase tracking-wide transition-all border-4 border-black transform hover:-translate-y-1">
              Contact
            </button>
          </div>
          
          {/* Centered on mobile, left-aligned on desktop */}
          <div className="flex gap-4 items-center justify-center lg:justify-start">
            <span className="text-neutral-500 font-bold uppercase text-sm">Follow:</span>
            <a href="#" className="w-12 h-12 bg-black text-white flex items-center justify-center hover:bg-yellow-400 hover:text-black transition-all">
              <Github className="w-5 h-5" />
            </a>
            <a href="#" className="w-12 h-12 bg-black text-white flex items-center justify-center hover:bg-yellow-400 hover:text-black transition-all">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="w-12 h-12 bg-black text-white flex items-center justify-center hover:bg-yellow-400 hover:text-black transition-all">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

// Template 6: Animated Gradient Text Focus
const HeroTemplate6 = ({ data }) => {
  return (
    <div className="h-screen w-screen bg-slate-950 flex items-center justify-center px-4 relative overflow-hidden">
      {/* Animated background gradients */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-20 animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500 rounded-full blur-3xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.02)_1px,transparent_1px)] bg-[size:100px_100px]"></div>
      
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm border border-white/10 px-4 py-2 rounded-full mb-8">
          <Sparkles className="w-4 h-4 text-purple-400" />
          <span className="text-white/80 text-sm font-medium">Available for new opportunities</span>
        </div>
        
        {/* Main heading with gradient */}
        <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black mb-6 leading-tight">
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-pulse">
            {data.fullName}
          </span>
        </h1>
        
        {/* Tagline */}
        <p className="text-2xl sm:text-3xl lg:text-4xl text-white/90 mb-6 font-light">
          {data.tagline}
        </p>
        
        {/* Description */}
        <p className="text-lg sm:text-xl text-white/60 max-w-3xl mx-auto leading-relaxed mb-12">
          {data.intro}
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button className="group bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-4 rounded-full font-semibold transition-all shadow-lg shadow-purple-500/30 flex items-center justify-center gap-2">
            View My Work
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="bg-white/5 backdrop-blur-sm hover:bg-white/10 text-white px-8 py-4 rounded-full font-semibold transition-all border border-white/20 flex items-center justify-center gap-2">
            <Mail className="w-5 h-5" />
            Get in Touch
          </button>
        </div>
        
        {/* Social Links */}
        <div className="flex gap-4 justify-center">
          <a href="#" className="w-12 h-12 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full flex items-center justify-center hover:bg-white/10 hover:border-purple-500/50 transition-all">
            <Github className="w-5 h-5 text-white" />
          </a>
          <a href="#" className="w-12 h-12 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full flex items-center justify-center hover:bg-white/10 hover:border-purple-500/50 transition-all">
            <Linkedin className="w-5 h-5 text-white" />
          </a>
          <a href="#" className="w-12 h-12 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full flex items-center justify-center hover:bg-white/10 hover:border-purple-500/50 transition-all">
            <Mail className="w-5 h-5 text-white" />
          </a>
        </div>
      </div>
    </div>
  );
};

// Template 7: Terminal/Code Style

const HeroTemplate7 = ({ data }) => {
  return (
    // Use min-h-screen for better flexibility and responsive padding
    <div className="min-h-screen w-full bg-slate-900 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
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
              {/* Responsive text size for the header */}
              <span className="text-slate-400 text-xs sm:text-sm font-mono">portfolio.sh</span>
            </div>
          </div>
          
          {/* Terminal Content with adaptive padding */}
          <div className="p-4 sm:p-6 md:p-8 font-mono">
            <div className="mb-4">
              <span className="text-green-400">guest@portfolio</span>
              <span className="text-white">:</span>
              <span className="text-blue-400">~</span>
              <span className="text-white">$ </span>
              <span className="text-white">./introduce.sh</span>
            </div>
            
            <div className="space-y-4 sm:space-y-6 mb-6">
              <div className="flex items-start gap-3">
                <Terminal className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-cyan-400 text-sm mb-1">Initializing portfolio...</p>
                  {/* Responsive heading for better fit on small screens */}
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-2">
                    {data.fullName}
                  </h1>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Code2 className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-yellow-400 text-sm mb-1">Loading profile...</p>
                   {/* Responsive tagline */}
                  <p className="text-lg sm:text-xl text-slate-300">{data.tagline}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Rocket className="w-5 h-5 text-purple-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-purple-400 text-sm mb-1">About:</p>
                   {/* Responsive intro text */}
                  <p className="text-slate-400 leading-relaxed text-sm sm:text-base">{data.intro}</p>
                </div>
              </div>
            </div>
            
            <div className="mb-6">
              <span className="text-green-400">guest@portfolio</span>
              <span className="text-white">:</span>
              <span className="text-blue-400">~</span>
              <span className="text-white">$ </span>
              <span className="text-white animate-pulse">_</span>
            </div>
            
            {/* Action Buttons are already responsive with flex-col sm:flex-row */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <button className="bg-green-500 hover:bg-green-600 text-black px-6 py-3 rounded font-semibold transition-all flex items-center justify-center gap-2 text-sm sm:text-base">
                <Terminal className="w-5 h-5" />
                ./view_projects.sh
              </button>
              <button className="bg-slate-700 hover:bg-slate-600 text-white px-6 py-3 rounded font-semibold transition-all border border-slate-600 flex items-center justify-center gap-2 text-sm sm:text-base">
                <Mail className="w-5 h-5" />
                ./contact.sh
              </button>
            </div>
            
            {/* Social Links with flex-wrap and adjusted gap for better spacing */}
            <div className="flex flex-wrap gap-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm sm:text-base">
                <span className="text-cyan-400">$</span> github
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm sm:text-base">
                <span className="text-cyan-400">$</span> linkedin
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm sm:text-base">
                <span className="text-cyan-400">$</span> email
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


// Template 8: Minimalist Bold Typography
const HeroTemplate8 = ({ data }) => {
  return (
    <div className="min-h-screen w-full bg-white flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative elements - now responsive */}
      <div className="absolute top-4 right-4 w-32 h-32 md:w-64 md:h-64 md:top-20 md:right-20 border-4 border-orange-500 rounded-full opacity-80"></div>
      <div className="absolute bottom-4 left-4 w-24 h-24 md:w-48 md:h-48 bg-blue-500 opacity-80"></div>
      <div className="hidden lg:block absolute top-1/2 right-1/3 w-32 h-32 bg-yellow-400 rounded-full opacity-80"></div>
      
      {/* Main content container with responsive text alignment */}
      <div className="relative z-10 max-w-6xl mx-auto w-full text-center sm:text-left">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-slate-900 text-white px-4 py-2 mb-8 transform -rotate-2">
          <Zap className="w-4 h-4 text-yellow-400" />
          <span className="text-sm font-bold uppercase tracking-wider">Open to Work</span>
        </div>
        
        {/* Main Content */}
        <div className="mb-10">
          {/* Responsive Heading */}
          <h1 className="text-6xl sm:text-7xl lg:text-9xl font-black text-slate-900 mb-6 leading-none uppercase">
            {data.fullName.split(' ').map((word, i) => (
              <React.Fragment key={i}>
                {i > 0 && <br className="hidden sm:block" />}
                {' '}
                <span className={i % 2 === 0 ? '' : 'text-transparent'} style={i % 2 !== 0 ? {WebkitTextStroke: '2px black'} : {}}>
                  {word}
                </span>
              </React.Fragment>
            ))}
          </h1>
          
          {/* Responsive Tagline */}
          <div className="flex items-center justify-center sm:justify-start gap-4 sm:gap-6 mb-8">
            <div className="h-2 w-16 sm:w-24 bg-orange-500"></div>
            <p className="text-xl sm:text-2xl lg:text-3xl text-slate-700 font-bold uppercase tracking-wide">
              {data.tagline}
            </p>
          </div>
          
          {/* Responsive Intro Text */}
          <p className="text-lg sm:text-xl text-slate-600 max-w-3xl leading-relaxed mx-auto sm:mx-0">
            {data.intro}
          </p>
        </div>
        
        {/* Actions - Stacks on mobile, row on larger screens */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start justify-center sm:justify-start gap-4 mb-10">
          <button className="group w-full sm:w-auto bg-slate-900 hover:bg-orange-500 text-white px-8 py-4 sm:px-10 sm:py-5 font-black uppercase tracking-wider transition-all transform hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center justify-center gap-3">
            <Globe className="w-6 h-6" />
            Explore Work
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="group w-full sm:w-auto bg-white hover:bg-slate-900 text-slate-900 hover:text-white px-8 py-4 sm:px-10 sm:py-5 font-black uppercase tracking-wider transition-all border-4 border-slate-900 transform hover:-translate-y-1 shadow-lg flex items-center justify-center gap-3">
            <Mail className="w-6 h-6" />
            Let's Talk
          </button>
        </div>
        
        {/* Social Links - Centered on mobile */}
        <div className="flex gap-4 sm:gap-6 items-center justify-center sm:justify-start">
          <span className="text-slate-500 font-black uppercase text-sm tracking-wider">Connect:</span>
          <a href="#" className="w-12 h-12 sm:w-14 sm:h-14 bg-slate-900 text-white flex items-center justify-center hover:bg-orange-500 transition-all transform hover:rotate-12">
            <Github className="w-6 h-6" />
          </a>
          <a href="#" className="w-12 h-12 sm:w-14 sm:h-14 bg-slate-900 text-white flex items-center justify-center hover:bg-blue-500 transition-all transform hover:rotate-12">
            <Linkedin className="w-6 h-6" />
          </a>
          <a href="#" className="w-12 h-12 sm:w-14 sm:h-14 bg-slate-900 text-white flex items-center justify-center hover:bg-yellow-400 hover:text-black transition-all transform hover:rotate-12">
            <Mail className="w-6 h-6" />
          </a>
        </div>
      </div>
    </div>
  );
};

// const HeroTemplate8 = ({ data }) => {
//   return (
//     // Simplified padding for the main container
//     <div className="min-h-screen w-full bg-white flex items-center justify-center px-4 relative overflow-hidden">
//       {/* Decorative elements are smaller */}
//       <div className="absolute top-4 right-4 w-24 h-24 md:w-48 md:h-48 md:top-16 md:right-16 border-2 border-orange-500 rounded-full opacity-80"></div>
//       <div className="absolute bottom-4 left-4 w-20 h-20 md:w-36 md:h-36 bg-blue-500 opacity-80"></div>
//       <div className="hidden lg:block absolute top-1/2 right-1/3 w-24 h-24 bg-yellow-400 rounded-full opacity-80"></div>
      
//       <div className="relative z-10 max-w-5xl mx-auto w-full text-center sm:text-left">
//         {/* Smaller badge with less margin */}
//         <div className="inline-flex items-center gap-2 bg-slate-900 text-white px-3 py-1.5 mb-6 transform -rotate-2">
//           <Zap className="w-3.5 h-3.5 text-yellow-400" />
//           <span className="text-xs font-bold uppercase tracking-wider">Open to Work</span>
//         </div>
        
//         <div className="mb-8">
//           {/* Reduced Heading font size and stroke */}
//           <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black text-slate-900 mb-5 leading-none uppercase">
//             {data.fullName.split(' ').map((word, i) => (
//               <React.Fragment key={i}>
//                 {i > 0 && <br className="hidden sm:block" />}
//                 {' '}
//                 <span className={i % 2 === 0 ? '' : 'text-transparent'} style={i % 2 !== 0 ? {WebkitTextStroke: '1.5px black'} : {}}>
//                   {word}
//                 </span>
//               </React.Fragment>
//             ))}
//           </h1>
          
//           {/* Reduced Tagline font size and element sizes */}
//           <div className="flex items-center justify-center sm:justify-start gap-4 mb-6">
//             <div className="h-1.5 w-12 sm:w-20 bg-orange-500"></div>
//             <p className="text-lg sm:text-xl lg:text-2xl text-slate-700 font-bold uppercase tracking-wide">
//               {data.tagline}
//             </p>
//           </div>
          
//           {/* Reduced Intro Text font size */}
//           <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed mx-auto sm:mx-0">
//             {data.intro}
//           </p>
//         </div>
        
//         {/* Actions with smaller buttons and tighter gap */}
//         <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-3 mb-8">
//           <button className="group w-full sm:w-auto bg-slate-900 hover:bg-orange-500 text-white px-6 py-3 font-black uppercase tracking-wider transition-all transform hover:-translate-y-1 shadow-md flex items-center justify-center gap-2.5 text-sm">
//             <Globe className="w-5 h-5" />
//             Explore Work
//             <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
//           </button>
//           <button className="group w-full sm:w-auto bg-white hover:bg-slate-900 text-slate-900 hover:text-white px-6 py-3 font-black uppercase tracking-wider transition-all border-2 border-slate-900 transform hover:-translate-y-1 shadow-md flex items-center justify-center gap-2.5 text-sm">
//             <Mail className="w-5 h-5" />
//             Let's Talk
//           </button>
//         </div>
        
//         {/* Smaller Social Links */}
//         <div className="flex gap-3 sm:gap-4 items-center justify-center sm:justify-start">
//           <span className="text-slate-500 font-black uppercase text-xs tracking-wider">Connect:</span>
//           <a href="#" className="w-10 h-10 bg-slate-900 text-white flex items-center justify-center hover:bg-orange-500 transition-all transform hover:rotate-12">
//             <Github className="w-5 h-5" />
//           </a>
//           <a href="#" className="w-10 h-10 bg-slate-900 text-white flex items-center justify-center hover:bg-blue-500 transition-all transform hover:rotate-12">
//             <Linkedin className="w-5 h-5" />
//           </a>
//           <a href="#" className="w-10 h-10 bg-slate-900 text-white flex items-center justify-center hover:bg-yellow-400 hover:text-black transition-all transform hover:rotate-12">
//             <Mail className="w-5 h-5" />
//           </a>
//         </div>
//       </div>
//     </div>
//   );
// };

// Demo Component with Template Switcher
const HeroDemo = ({activeTemplate}) => {
  // const [activeTemplate, setActiveTemplate] = useState(1);
  const mockData = {
    fullName: "Alex Johnson",
    tagline: "Full Stack Developer & UI/UX Designer",
    intro: "Crafting beautiful digital experiences with clean code and creative design. Passionate about building products that make a difference.",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
  };

  return (
    <div className="relative">
      {/* Template Switcher */}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-white rounded-full shadow-lg border border-slate-200 p-1 flex gap-1">
        {/* <button
          onClick={() => setActiveTemplate(1)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            activeTemplate === 1 ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Template 1
        </button>
        <button
          onClick={() => setActiveTemplate(2)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            activeTemplate === 2 ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Template 2
        </button>
        <button
          onClick={() => setActiveTemplate(3)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            activeTemplate === 3 ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Template 3
        </button> */}
      </div>

      {/* Render Active Template */}
      {activeTemplate === 1 && <HeroTemplate1 data={mockData} />}
      {activeTemplate === 2 && <HeroTemplate2 data={mockData} />}
      {activeTemplate === 3 && <HeroTemplate3 data={mockData} />}
      {activeTemplate === 4 && <HeroTemplate4 data={mockData} />}
      {activeTemplate === 5 && <HeroTemplate5 data={mockData} />}
      {activeTemplate === 6 && <HeroTemplate6 data={mockData} />}
      {activeTemplate === 7 && <HeroTemplate7 data={mockData} />}
      {activeTemplate === 8 && <HeroTemplate8 data={mockData} />}
    </div>
  );
};

export default HeroDemo;