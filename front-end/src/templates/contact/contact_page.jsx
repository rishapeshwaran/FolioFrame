import React, { useState } from 'react';
import { Mail, Linkedin, Github, Send, MapPin, Phone, MessageSquare, Sparkles, Terminal, Zap, Twitter, Instagram } from 'lucide-react';

// Contact Template 1: Gradient Split (matches HeroTemplate1)
const ContactTemplate1 = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <div className="min-h-screen w-full bg-slate-950 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-purple-500/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-purple-500/30">
            <Sparkles className="w-4 h-4 text-purple-300" />
            <span className="text-purple-200 text-sm font-medium">Get In Touch</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-bold text-white mb-4">
            Contact Me
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Let's work together on your next project
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <div className="bg-gradient-to-br from-purple-900/50 via-slate-900/50 to-slate-950/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-purple-300 text-sm font-medium mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label className="block text-purple-300 text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div>
                <label className="block text-purple-300 text-sm font-medium mb-2">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  rows="5"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                  placeholder="Your message..."
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 shadow-lg shadow-purple-500/30"
              >
                <Send className="w-5 h-5" />
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-purple-900/50 via-slate-900/50 to-slate-950/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center border border-purple-500/30">
                    <Mail className="w-6 h-6 text-purple-300" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Email</p>
                    <a href="mailto:hello@example.com" className="text-white hover:text-purple-400 transition-colors">
                      hello@example.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center border border-purple-500/30">
                    <Phone className="w-6 h-6 text-purple-300" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Phone</p>
                    <a href="tel:+1234567890" className="text-white hover:text-purple-400 transition-colors">
                      +1 (234) 567-890
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center border border-purple-500/30">
                    <MapPin className="w-6 h-6 text-purple-300" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Location</p>
                    <p className="text-white">San Francisco, CA</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-gradient-to-br from-purple-900/50 via-slate-900/50 to-slate-950/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Connect With Me</h3>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-white/20 transition-all border border-white/20">
                  <Github className="w-6 h-6 text-white" />
                </a>
                <a href="#" className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-white/20 transition-all border border-white/20">
                  <Linkedin className="w-6 h-6 text-white" />
                </a>
                <a href="#" className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-white/20 transition-all border border-white/20">
                  <Twitter className="w-6 h-6 text-white" />
                </a>
                <a href="#" className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-white/20 transition-all border border-white/20">
                  <Instagram className="w-6 h-6 text-white" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Contact Template 2: Minimalist Center (matches HeroTemplate2)
const ContactTemplate2 = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <div className="min-h-screen w-full bg-white py-20 px-4 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-40"></div>

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-full mb-6">
            <MessageSquare className="w-4 h-4 text-slate-700" />
            <span className="text-slate-700 text-sm font-medium">Let's Talk</span>
          </div>
          <h2 className="text-6xl lg:text-7xl font-bold bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent mb-4">
            Get In Touch
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Have a project in mind? Let's collaborate
          </p>
        </div>

        {/* Contact Form */}
        <div className="bg-white rounded-3xl p-8 shadow-lg border border-slate-200 mb-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-slate-700 text-sm font-medium mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-400 transition-colors"
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label className="block text-slate-700 text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-400 transition-colors"
                  placeholder="your@email.com"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-slate-700 text-sm font-medium mb-2">Message</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                rows="5"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-400 transition-colors resize-none"
                placeholder="Tell me about your project..."
                required
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-full font-medium transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <Send className="w-5 h-5" />
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Links */}
        <div className="grid md:grid-cols-3 gap-6">
          <a href="mailto:hello@example.com" className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200 hover:shadow-xl transition-all text-center group">
            <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-slate-200 transition-colors">
              <Mail className="w-6 h-6 text-slate-700" />
            </div>
            <p className="text-slate-900 font-semibold">Email</p>
            <p className="text-slate-600 text-sm mt-1">hello@example.com</p>
          </a>
          <a href="#" className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200 hover:shadow-xl transition-all text-center group">
            <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-slate-200 transition-colors">
              <Linkedin className="w-6 h-6 text-slate-700" />
            </div>
            <p className="text-slate-900 font-semibold">LinkedIn</p>
            <p className="text-slate-600 text-sm mt-1">Connect with me</p>
          </a>
          <a href="#" className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200 hover:shadow-xl transition-all text-center group">
            <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-slate-200 transition-colors">
              <Github className="w-6 h-6 text-slate-700" />
            </div>
            <p className="text-slate-900 font-semibold">GitHub</p>
            <p className="text-slate-600 text-sm mt-1">View my code</p>
          </a>
        </div>
      </div>
    </div>
  );
};

// Contact Template 3: Bold Asymmetric (matches HeroTemplate3)
const ContactTemplate3 = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <div className="min-h-screen w-full bg-slate-50 py-20 px-4 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-orange-200 to-transparent opacity-30"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-gradient-to-tr from-blue-200 to-transparent opacity-30"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <div className="inline-block bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-semibold mb-6 shadow-lg">
            ⚡ Let's Connect
          </div>
          <h2 className="text-6xl lg:text-7xl font-black text-slate-900 mb-6 leading-none">
            Get In<br/>
            <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
              Touch
            </span>
          </h2>
          <p className="text-2xl text-slate-700 font-semibold">
            Ready to start your project?
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border-8 border-white">
            <h3 className="text-3xl font-black text-slate-900 mb-6">Send Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-slate-700 text-sm font-bold mb-2 uppercase">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-100 border-2 border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 transition-colors font-medium"
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label className="block text-slate-700 text-sm font-bold mb-2 uppercase">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-100 border-2 border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 transition-colors font-medium"
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div>
                <label className="block text-slate-700 text-sm font-bold mb-2 uppercase">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  rows="5"
                  className="w-full px-4 py-3 bg-slate-100 border-2 border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 transition-colors resize-none font-medium"
                  placeholder="Your message..."
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-slate-900 hover:bg-orange-500 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Send Now
              </button>
            </form>
          </div>

          {/* Contact Cards */}
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-8 shadow-xl border-8 border-white">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-pink-500 rounded-2xl flex items-center justify-center">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <div>
                  <p className="text-slate-600 text-sm font-bold uppercase">Email Me</p>
                  <a href="mailto:hello@example.com" className="text-2xl font-black text-slate-900 hover:text-orange-500 transition-colors">
                    hello@example.com
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-xl border-8 border-white">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-pink-500 rounded-2xl flex items-center justify-center">
                  <Phone className="w-8 h-8 text-white" />
                </div>
                <div>
                  <p className="text-slate-600 text-sm font-bold uppercase">Call Me</p>
                  <a href="tel:+1234567890" className="text-2xl font-black text-slate-900 hover:text-orange-500 transition-colors">
                    +1 (234) 567-890
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-xl border-8 border-white">
              <h3 className="text-xl font-black text-slate-900 mb-4 uppercase">Social Links</h3>
              <div className="flex gap-4">
                <a href="#" className="w-14 h-14 bg-slate-900 hover:bg-orange-500 text-white rounded-xl flex items-center justify-center transition-all shadow-md">
                  <Github className="w-7 h-7" />
                </a>
                <a href="#" className="w-14 h-14 bg-slate-900 hover:bg-orange-500 text-white rounded-xl flex items-center justify-center transition-all shadow-md">
                  <Linkedin className="w-7 h-7" />
                </a>
                <a href="#" className="w-14 h-14 bg-slate-900 hover:bg-orange-500 text-white rounded-xl flex items-center justify-center transition-all shadow-md">
                  <Twitter className="w-7 h-7" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Contact Template 4: Glassmorphism (matches HeroTemplate4)
const ContactTemplate4 = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 py-20 px-4 relative overflow-hidden">
      {/* Animated background shapes */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-white rounded-full blur-3xl opacity-10 animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-yellow-300 rounded-full blur-3xl opacity-10 animate-pulse" style={{animationDelay: '2s'}}></div>

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/30">
            <MessageSquare className="w-4 h-4 text-white" />
            <span className="text-white text-sm font-medium">Contact</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-bold text-white mb-4">
            Let's Work Together
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Have a project in mind? Reach out and let's create something amazing
          </p>
        </div>

        {/* Contact Form */}
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 mb-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white text-sm font-semibold mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-colors backdrop-blur-sm"
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label className="block text-white text-sm font-semibold mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-colors backdrop-blur-sm"
                  placeholder="your@email.com"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-white text-sm font-semibold mb-2">Message</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                rows="5"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-colors resize-none backdrop-blur-sm"
                placeholder="Tell me about your project..."
                required
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-white hover:bg-white/90 text-purple-600 px-8 py-4 rounded-xl font-semibold transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" />
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Links */}
        <div className="grid md:grid-cols-3 gap-6">
          <a href="mailto:hello@example.com" className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all text-center">
            <Mail className="w-8 h-8 text-white mx-auto mb-3" />
            <p className="text-white font-semibold">Email</p>
            <p className="text-white/70 text-sm mt-1">hello@example.com</p>
          </a>
          <a href="#" className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all text-center">
            <Linkedin className="w-8 h-8 text-white mx-auto mb-3" />
            <p className="text-white font-semibold">LinkedIn</p>
            <p className="text-white/70 text-sm mt-1">Connect</p>
          </a>
          <a href="#" className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all text-center">
            <Github className="w-8 h-8 text-white mx-auto mb-3" />
            <p className="text-white font-semibold">GitHub</p>
            <p className="text-white/70 text-sm mt-1">@username</p>
          </a>
        </div>
      </div>
    </div>
  );
};

// Contact Template 5: Magazine Style (matches HeroTemplate5)
const ContactTemplate5 = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <div className="min-h-screen w-full bg-neutral-50 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <div className="inline-block bg-black text-white px-4 py-2 text-xs font-bold uppercase tracking-wider mb-6 transform -rotate-1">
            Get In Touch
          </div>
          <h2 className="text-7xl lg:text-8xl font-black text-black mb-6 leading-none uppercase">
            Contact
            <br/>
            <span className="text-transparent" style={{WebkitTextStroke: '2px black'}}>
              Me
            </span>
          </h2>
          <div className="flex items-center gap-6">
            <div className="h-1 w-16 bg-black"></div>
            <p className="text-xl text-neutral-600 font-bold uppercase tracking-wide">
              Let's Create Together
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="relative">
            <div className="absolute -inset-4 border-8 border-black rounded-2xl"></div>
            <div className="relative bg-white rounded-2xl p-8 shadow-2xl">
              <h3 className="text-3xl font-black text-black mb-6 uppercase">Send Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-black text-sm font-bold mb-2 uppercase tracking-wider">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 bg-white border-4 border-black rounded-none text-black placeholder-neutral-400 focus:outline-none font-bold"
                    placeholder="YOUR NAME"
                    required
                  />
                </div>
                <div>
                  <label className="block text-black text-sm font-bold mb-2 uppercase tracking-wider">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 bg-white border-4 border-black rounded-none text-black placeholder-neutral-400 focus:outline-none font-bold"
                    placeholder="YOUR@EMAIL.COM"
                    required
                  />
                </div>
                <div>
                  <label className="block text-black text-sm font-bold mb-2 uppercase tracking-wider">Message</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    rows="5"
                    className="w-full px-4 py-3 bg-white border-4 border-black rounded-none text-black placeholder-neutral-400 focus:outline-none resize-none font-bold"
                    placeholder="YOUR MESSAGE..."
                    required
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-black hover:bg-neutral-800 text-white px-8 py-4 rounded-none font-black uppercase tracking-wide transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Send
                </button>
              </form>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="relative">
              <div className="absolute -inset-4 border-8 border-black rounded-2xl"></div>
              <div className="relative bg-white rounded-2xl p-8 shadow-2xl">
                <h3 className="text-2xl font-black text-black mb-6 uppercase">Direct Contact</h3>
                <div className="space-y-4">
                  <a href="mailto:hello@example.com" className="flex items-center gap-4 group">
                    <div className="w-12 h-12 bg-black group-hover:bg-yellow-400 transition-all flex items-center justify-center">
                      <Mail className="w-6 h-6 text-white group-hover:text-black transition-colors" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase text-neutral-600">Email</p>
                      <p className="text-lg font-black text-black uppercase">hello@example.com</p>
                    </div>
                  </a>
                  <a href="tel:+1234567890" className="flex items-center gap-4 group">
                    <div className="w-12 h-12 bg-black group-hover:bg-yellow-400 transition-all flex items-center justify-center">
                      <Phone className="w-6 h-6 text-white group-hover:text-black transition-colors" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase text-neutral-600">Phone</p>
                      <p className="text-lg font-black text-black uppercase">+1 234 567 890</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 border-8 border-black rounded-2xl"></div>
              <div className="relative bg-white rounded-2xl p-8 shadow-2xl">
                <h3 className="text-2xl font-black text-black mb-6 uppercase">Social Media</h3>
                <div className="flex gap-4">
                  <a href="#" className="w-14 h-14 bg-black text-white flex items-center justify-center hover:bg-yellow-400 hover:text-black transition-all">
                    <Github className="w-7 h-7" />
                  </a>
                  <a href="#" className="w-14 h-14 bg-black text-white flex items-center justify-center hover:bg-yellow-400 hover:text-black transition-all">
                    <Linkedin className="w-7 h-7" />
                  </a>
                  <a href="#" className="w-14 h-14 bg-black text-white flex items-center justify-center hover:bg-yellow-400 hover:text-black transition-all">
                    <Twitter className="w-7 h-7" />
                  </a>
                  <a href="#" className="w-14 h-14 bg-black text-white flex items-center justify-center hover:bg-yellow-400 hover:text-black transition-all">
                    <Instagram className="w-7 h-7" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Contact Template 6: Animated Gradient (matches HeroTemplate6)
const ContactTemplate6 = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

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

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm border border-white/10 px-4 py-2 rounded-full mb-8">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-white/80 text-sm font-medium">Let's Connect</span>
          </div>
          <h2 className="text-6xl sm:text-7xl lg:text-8xl font-black mb-6 leading-tight">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              Contact
            </span>
          </h2>
          <p className="text-2xl sm:text-3xl text-white/90 max-w-3xl mx-auto font-light">
            Ready to bring your ideas to life
          </p>
        </div>

        {/* Contact Form */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 mb-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="your@email.com"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">Message</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                rows="5"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                placeholder="Your message..."
                required
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-4 rounded-full font-semibold transition-all shadow-lg shadow-purple-500/30 flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" />
              Send Message
            </button>
          </form>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-4">
          <a href="mailto:hello@example.com" className="w-14 h-14 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full flex items-center justify-center hover:bg-white/10 hover:border-purple-500/50 transition-all">
            <Mail className="w-6 h-6 text-white" />
          </a>
          <a href="#" className="w-14 h-14 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full flex items-center justify-center hover:bg-white/10 hover:border-purple-500/50 transition-all">
            <Linkedin className="w-6 h-6 text-white" />
          </a>
          <a href="#" className="w-14 h-14 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full flex items-center justify-center hover:bg-white/10 hover:border-purple-500/50 transition-all">
            <Github className="w-6 h-6 text-white" />
          </a>
          <a href="#" className="w-14 h-14 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full flex items-center justify-center hover:bg-white/10 hover:border-purple-500/50 transition-all">
            <Twitter className="w-6 h-6 text-white" />
          </a>
        </div>
      </div>
    </div>
  );
};

// Contact Template 7: Terminal Style (matches HeroTemplate7)
const ContactTemplate7 = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <div className="min-h-screen w-full bg-slate-900 py-20 px-4">
      <div className="max-w-5xl mx-auto">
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
              <span className="text-slate-400 text-sm font-mono">contact.sh</span>
            </div>
          </div>
          
          {/* Terminal Content */}
          <div className="p-8 font-mono">
            <div className="mb-6">
              <span className="text-green-400">guest@portfolio</span>
              <span className="text-white">:</span>
              <span className="text-blue-400">~</span>
              <span className="text-white">$ </span>
              <span className="text-white">./contact.sh</span>
            </div>
            
            <div className="text-cyan-400 text-sm mb-6">Initializing contact form...</div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-yellow-400">$</span>
                  <span className="text-slate-300 text-sm">Enter your name:</span>
                </div>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded text-white placeholder-slate-500 focus:outline-none focus:border-green-500 transition-colors font-mono"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-yellow-400">$</span>
                  <span className="text-slate-300 text-sm">Enter your email:</span>
                </div>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded text-white placeholder-slate-500 focus:outline-none focus:border-green-500 transition-colors font-mono"
                  placeholder="john@example.com"
                  required
                />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-yellow-400">$</span>
                  <span className="text-slate-300 text-sm">Enter your message:</span>
                </div>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  rows="5"
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded text-white placeholder-slate-500 focus:outline-none focus:border-green-500 transition-colors resize-none font-mono"
                  placeholder="Your message..."
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="bg-green-500 hover:bg-green-600 text-black px-6 py-3 rounded font-semibold transition-all flex items-center gap-2 font-mono"
              >
                <Terminal className="w-5 h-5" />
                ./send_message.sh
              </button>
            </form>

            <div className="mt-8 pt-8 border-t border-slate-700">
              <div className="text-cyan-400 text-sm mb-4">Contact information:</div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-purple-400">$</span>
                  <span className="text-slate-400 text-sm">email: </span>
                  <a href="mailto:hello@example.com" className="text-white hover:text-green-400 transition-colors">hello@example.com</a>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-purple-400">$</span>
                  <span className="text-slate-400 text-sm">github: </span>
                  <a href="#" className="text-white hover:text-green-400 transition-colors">@username</a>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-purple-400">$</span>
                  <span className="text-slate-400 text-sm">linkedin: </span>
                  <a href="#" className="text-white hover:text-green-400 transition-colors">@username</a>
                </div>
              </div>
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

// Contact Template 8: Bold Typography (matches HeroTemplate8)
const ContactTemplate8 = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <div className="min-h-screen w-full bg-white py-20 px-4 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 right-20 w-64 h-64 border-4 border-orange-500 rounded-full"></div>
      <div className="absolute bottom-20 left-20 w-48 h-48 bg-blue-500"></div>
      <div className="absolute top-1/2 right-1/3 w-32 h-32 bg-yellow-400 rounded-full"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 bg-slate-900 text-white px-4 py-2 mb-8 transform -rotate-2">
            <Zap className="w-4 h-4 text-yellow-400" />
            <span className="text-sm font-bold uppercase tracking-wider">Get In Touch</span>
          </div>
          
          <h2 className="text-7xl sm:text-8xl lg:text-9xl font-black text-slate-900 mb-6 leading-none uppercase">
            Let's<br/>
            <span className="text-transparent" style={{WebkitTextStroke: '2px black'}}>
              Talk
            </span>
          </h2>
          
          <div className="flex items-center gap-6">
            <div className="h-2 w-24 bg-orange-500"></div>
            <p className="text-2xl sm:text-3xl text-slate-700 font-bold uppercase tracking-wide">
              Start Your Project
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white border-4 border-slate-900 p-8 shadow-lg">
            <h3 className="text-3xl font-black text-slate-900 uppercase mb-6">Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-slate-900 text-sm font-black mb-2 uppercase tracking-wider">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 bg-white border-4 border-slate-900 rounded-none text-slate-900 placeholder-slate-400 focus:outline-none font-bold"
                  placeholder="YOUR NAME"
                  required
                />
              </div>
              <div>
                <label className="block text-slate-900 text-sm font-black mb-2 uppercase tracking-wider">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 bg-white border-4 border-slate-900 rounded-none text-slate-900 placeholder-slate-400 focus:outline-none font-bold"
                  placeholder="YOUR@EMAIL.COM"
                  required
                />
              </div>
              <div>
                <label className="block text-slate-900 text-sm font-black mb-2 uppercase tracking-wider">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  rows="5"
                  className="w-full px-4 py-3 bg-white border-4 border-slate-900 rounded-none text-slate-900 placeholder-slate-400 focus:outline-none resize-none font-bold"
                  placeholder="YOUR MESSAGE..."
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-slate-900 hover:bg-orange-500 text-white px-10 py-5 font-black uppercase tracking-wider transition-all transform hover:-translate-y-1 shadow-lg flex items-center justify-center gap-3"
              >
                <Send className="w-6 h-6" />
                Send
              </button>
            </form>
          </div>

          {/* Contact Cards */}
          <div className="space-y-6">
            <div className="bg-white border-4 border-slate-900 p-8 shadow-lg">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-20 h-20 bg-slate-900 text-white flex items-center justify-center hover:bg-orange-500 transition-all transform hover:rotate-12">
                  <Mail className="w-10 h-10" />
                </div>
                <div>
                  <p className="text-sm font-black uppercase text-slate-600 tracking-wider">Email</p>
                  <a href="mailto:hello@example.com" className="text-2xl font-black text-slate-900 uppercase hover:text-orange-500 transition-colors">
                    hello@example.com
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white border-4 border-slate-900 p-8 shadow-lg">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-20 h-20 bg-slate-900 text-white flex items-center justify-center hover:bg-orange-500 transition-all transform hover:rotate-12">
                  <Phone className="w-10 h-10" />
                </div>
                <div>
                  <p className="text-sm font-black uppercase text-slate-600 tracking-wider">Phone</p>
                  <a href="tel:+1234567890" className="text-2xl font-black text-slate-900 uppercase hover:text-orange-500 transition-colors">
                    +1 234 567 890
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white border-4 border-slate-900 p-8 shadow-lg">
              <h3 className="text-xl font-black text-slate-900 uppercase mb-4">Follow Me</h3>
              <div className="flex gap-4">
                <a href="#" className="w-16 h-16 bg-slate-900 text-white flex items-center justify-center hover:bg-orange-500 transition-all transform hover:rotate-12">
                  <Github className="w-8 h-8" />
                </a>
                <a href="#" className="w-16 h-16 bg-slate-900 text-white flex items-center justify-center hover:bg-blue-500 transition-all transform hover:rotate-12">
                  <Linkedin className="w-8 h-8" />
                </a>
                <a href="#" className="w-16 h-16 bg-slate-900 text-white flex items-center justify-center hover:bg-yellow-400 hover:text-black transition-all transform hover:rotate-12">
                  <Twitter className="w-8 h-8" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Demo Component
const ContactDemo = ({activeTemplate}) => {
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
      {activeTemplate === 1 && <ContactTemplate1 />}
      {activeTemplate === 2 && <ContactTemplate2 />}
      {activeTemplate === 3 && <ContactTemplate3 />}
      {activeTemplate === 4 && <ContactTemplate4 />}
      {activeTemplate === 5 && <ContactTemplate5 />}
      {activeTemplate === 6 && <ContactTemplate6 />}
      {activeTemplate === 7 && <ContactTemplate7 />}
      {activeTemplate === 8 && <ContactTemplate8 />}
    </div>
  );
};

export default ContactDemo;