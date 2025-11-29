// src/components/TemplatesSlider.jsx

import React, { useEffect, useRef, useState } from 'react';
import TemplateCard from './TemplateCard';
import HeroDemo from '../components/sections/hero/hero_page.jsx';

// Icons
const ChevronLeftIcon = (props) => ( <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m15 18-6-6 6-6" /></svg> );
const ChevronRightIcon = (props) => ( <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m9 18 6-6-6-6" /></svg> );
const XIcon = (props) => ( <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg> );

// The updated templates array to match your 8 hero sections
const templates = [
    { id: 1, name: 'Cosmic Gradient', description: 'A sleek, dark-themed split-screen layout perfect for a modern feel.' },
    { id: 2, name: 'Minimal Focus', description: 'A clean, centered layout that puts your identity front and center.' },
    { id: 3, name: 'Bold Asymmetric', description: 'A creative and dynamic layout that breaks the grid for a stylish impact.' },
    { id: 4, name: 'Glassmorphic', description: 'A trendy, translucent design that creates a sense of depth and modernity.' },
    { id: 5, name: 'Magazine Style', description: 'An editorial-inspired layout with bold typography and a strong visual presence.' },
    { id: 6, name: 'Vivid Gradient', description: 'A vibrant, animated gradient text focus for a futuristic and energetic vibe.' },
    { id: 7, name: 'Terminal Chic', description: 'A developer-centric, terminal-style design that speaks volumes to the tech-savvy.' },
    { id: 8, name: 'Bold Typography', description: 'A minimalist design that uses strong, oversized typography as the main visual element.' },
];

const TemplatesSlider = () => {
  const swiperRef = useRef(null);
  const [showPreview, setShowPreview] = useState(false);
  const [selectedTemplateId, setSelectedTemplateId] = useState(null);

  // Function to open the preview modal
  const handlePreview = (id) => {
    setSelectedTemplateId(id);
    setShowPreview(true);
  };

  // Function to close the preview modal
  const handleClosePreview = () => {
    setShowPreview(false);
    setSelectedTemplateId(null);
  };

  // Dynamically load Swiper.js and initialize it
  useEffect(() => {
    const swiperScript = document.createElement('script');
    swiperScript.src = 'https://unpkg.com/swiper/swiper-bundle.min.js';
    swiperScript.async = true;
    
    swiperScript.onload = () => {
        if (swiperRef.current && window.Swiper) {
            new window.Swiper(swiperRef.current, {
                loop: true,
                slidesPerView: 1,
                spaceBetween: 24,
                autoplay: { delay: 4000, disableOnInteraction: false },
                pagination: { el: '.swiper-pagination', clickable: true },
                navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
                breakpoints: {
                    768: { slidesPerView: 2 },
                    1280: { slidesPerView: 3 },
                },
            });
        }
    };
    
    document.body.appendChild(swiperScript);
    
    return () => { document.body.removeChild(swiperScript); };
  }, []);

  
  const renderFullPreview = () => {
      switch (selectedTemplateId) {
        case 1: return <HeroDemo activeTemplate={1}/>;
          case 2: return <HeroDemo activeTemplate={2}/>;
          case 3: return <HeroDemo activeTemplate={3}/>;
          case 4: return <HeroDemo activeTemplate={4}/>;
          case 5: return <HeroDemo activeTemplate={5}/>;
          case 6: return <HeroDemo activeTemplate={6}/>;
          case 7: return <HeroDemo activeTemplate={7}/>;
          case 8: return <HeroDemo activeTemplate={8}/>;
          default: return null;
      }
  };

  return (
    <>
      <link rel="stylesheet" href="https://unpkg.com/swiper/swiper-bundle.min.css" />
      <section id="templates" className="py-20 sm:py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">Beautiful Templates for Every Style</h2>
            <p className="mt-4 max-w-xl mx-auto text-lg text-gray-600">Choose from professionally designed templates that showcase your work perfectly.</p>
          </div>

          <div className="relative">
            <div className="swiper" ref={swiperRef}>
              <div className="swiper-wrapper pb-16">
                {templates.map((template) => (
                  <div key={template.id} className="swiper-slide h-auto">
                    <TemplateCard template={template} onPreview={handlePreview} />
                  </div>
                ))}
              </div>
              <div className="swiper-pagination"></div>
            </div>
            <div className="swiper-button-prev absolute top-1/2 -translate-y-1/2 left-0 z-10 p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-md cursor-pointer hover:bg-white text-gray-700 hover:text-indigo-600 hidden lg:block"><ChevronLeftIcon /></div>
            <div className="swiper-button-next absolute top-1/2 -translate-y-1/2 right-0 z-10 p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-md cursor-pointer hover:bg-white text-gray-700 hover:text-indigo-600 hidden lg:block"><ChevronRightIcon /></div>
          </div>
        </div>
      </section>

      {/* Full Screen Preview Modal */}
      {showPreview && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center animate-fadeIn">
           <div className="relative w-full h-full bg-white">
                <button onClick={handleClosePreview} className="absolute top-4 right-4 z-50 p-2 bg-white/50 rounded-full hover:bg-white text-black">
                    <XIcon className="w-8 h-8"/>
                </button>
                <div className="w-full h-full">
                    {renderFullPreview()}
                </div>
           </div>
        </div>
      )}
    </>
  );
};

export default TemplatesSlider;