// import React, { useState, useEffect } from 'react';
// import { ArrowUp, Menu, X } from 'lucide-react';

// // Import Section Demo templates
// import HeroDemo from './templates/hero/hero_page';
// import AboutDemo from './templates/about/about_page';
// import ProjectsDemo from './templates/projects/project_page';
// import SkillsDemo from './templates/skills/skills_page';
// import ContactDemo from './templates/contact/contact_page';
// import ExperienceDemo from './templates/experience/experience_page';
// import EducationDemo from './templates/education/education_page';
// import CertificatesDemo from './templates/certifacations/certification_page';

// const PortfolioRenderPage = () => {
//     const [activeSection, setActiveSection] = useState('hero');
//     const [showScrollTop, setShowScrollTop] = useState(false);
//     const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//     const [isMobile, setIsMobile] = useState(false);

//     // Navbar Position Configuration: 'top', 'bottom', 'left', 'right', 'none'
//     const navBarPos = 'bottom';

//     const portfolioConfig = [
//         { order: 0, section_id: 'hero', template: 2 },
//         { order: 1, section_id: 'about', template: 2 },
//         { order: 2, section_id: 'projects', template: 2 },
//         { order: 3, section_id: 'skills', template: 2 },
//         { order: 4, section_id: 'contact', template: 2 },
//     ];

//     const allSections = [
//         { id: 'hero', name: 'Hero', icon: '🚀', component: HeroDemo },
//         { id: 'about', name: 'About Me', icon: '👤', component: AboutDemo },
//         { id: 'skills', name: 'Skills', icon: '⚡', component: SkillsDemo },
//         { id: 'projects', name: 'Projects', icon: '💼', component: ProjectsDemo },
//         { id: 'experience', name: 'Experience', icon: '🎯', component: ExperienceDemo },
//         { id: 'education', name: 'Education', icon: '🎓', component: EducationDemo },
//         { id: 'certificates', name: 'Certificates', icon: '🏆', component: CertificatesDemo },
//         { id: 'contact', name: 'Contact', icon: '📧', component: ContactDemo }
//     ];

//     const sortedSections = [...portfolioConfig].sort((a, b) => a.order - b.order);

//     const navItems = sortedSections.map(config => {
//         const section = allSections.find(s => s.id === config.section_id);
//         return {
//             id: config.section_id,
//             name: section?.name || config.section_id,
//             icon: section?.icon || '📄'
//         };
//     });

//     // Check if device is mobile
//     useEffect(() => {
//         const checkMobile = () => {
//             setIsMobile(window.innerWidth < 768);
//         };
        
//         checkMobile();
//         window.addEventListener('resize', checkMobile);
//         return () => window.removeEventListener('resize', checkMobile);
//     }, []);

//     // Handle scroll events
//     useEffect(() => {
//         const handleScroll = () => {
//             setShowScrollTop(window.scrollY > 300);

//             // Auto-hide mobile menu on scroll
//             if (isMobile && isMobileMenuOpen) {
//                 setIsMobileMenuOpen(false);
//             }

//             const sections = sortedSections.map(config => config.section_id);
//             for (const sectionId of sections) {
//                 const element = document.getElementById(sectionId);
//                 if (element) {
//                     const rect = element.getBoundingClientRect();
//                     if (rect.top <= 100 && rect.bottom >= 100) {
//                         setActiveSection(sectionId);
//                         break;
//                     }
//                 }
//             }
//         };

//         window.addEventListener('scroll', handleScroll);
//         return () => window.removeEventListener('scroll', handleScroll);
//     }, [sortedSections, isMobile, isMobileMenuOpen]);

//     // Get navbar styles based on position
//     const getNavbarStyles = () => {
//         if (isMobile) return 'hidden'; // Hide desktop navbar on mobile
        
//         const baseStyles = 'fixed bg-white shadow-lg z-50';
//         const positions = {
//             top: 'top-0 left-0 right-0',
//             bottom: 'bottom-0 left-0 right-0',
//             left: 'top-0 left-0 bottom-0 w-20',
//             right: 'top-0 right-0 bottom-0 w-20'
//         };
//         return `${baseStyles} ${positions[navBarPos] || positions.bottom}`;
//     };

//     const getNavContainerStyles = () => {
//         if (navBarPos === 'left' || navBarPos === 'right') {
//             return 'flex flex-col items-center justify-center h-full py-4';
//         }
//         return 'flex justify-center items-center h-16';
//     };

//     const getNavItemsWrapperStyles = () => {
//         if (navBarPos === 'left' || navBarPos === 'right') {
//             return 'flex flex-col space-y-2 overflow-y-auto';
//         }
//         return 'flex space-x-1 overflow-x-auto';
//     };

//     const getMainPadding = () => {
//         if (navBarPos === 'none') return '';
//         if (isMobile) return ''; // No padding on mobile
        
//         const paddings = {
//             top: 'pt-16',
//             bottom: 'pb-16',
//             left: 'pl-20',
//             right: 'pr-20'
//         };
//         return paddings[navBarPos] || 'pb-16';
//     };

//     const getScrollTopPosition = () => {
//         if (isMobile) return 'bottom-20 right-4';
//         if (navBarPos === 'none') return 'bottom-8 right-8';
        
//         const positions = {
//             top: 'bottom-8 right-8',
//             bottom: 'bottom-20 right-8',
//             left: 'bottom-8 right-8',
//             right: 'bottom-8 right-28'
//         };
//         return positions[navBarPos] || 'bottom-20 right-8';
//     };

//     const getButtonStyles = (isActive) => {
//         const baseStyles = 'font-medium transition-colors';
//         const activeStyles = isActive ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100';
        
//         if (navBarPos === 'left' || navBarPos === 'right') {
//             return `${baseStyles} ${activeStyles} p-3 rounded-lg flex flex-col items-center text-xs`;
//         }
//         return `${baseStyles} ${activeStyles} px-4 py-2 rounded-lg text-sm whitespace-nowrap`;
//     };

//     const scrollToSection = (sectionId) => {
//         const element = document.getElementById(sectionId);
//         if (element) {
//             const offset = (navBarPos === 'top' && !isMobile) ? 80 : 0;
//             const elementPosition = element.getBoundingClientRect().top + window.scrollY;
//             window.scrollTo({
//                 top: elementPosition - offset,
//                 behavior: 'smooth'
//             });
//         }
//         // Close mobile menu after navigation
//         if (isMobile) {
//             setIsMobileMenuOpen(false);
//         }
//     };

//     const scrollToTop = () => {
//         window.scrollTo({
//             top: 0,
//             behavior: 'smooth'
//         });
//     };

//     return (
//         <div className="min-h-screen">
//             {/* Custom Scrollbar Styles */}
//             <style>{`
//                 /* Webkit browsers (Chrome, Safari, Edge) */
//                 ::-webkit-scrollbar {
//                     width: 12px;
//                     height: 12px;
//                 }

//                 ::-webkit-scrollbar-track {
//                     background: #f1f5f9;
//                     border-radius: 10px;
//                 }

//                 ::-webkit-scrollbar-thumb {
//                     background: linear-gradient(180deg, #3b82f6, #2563eb);
//                     border-radius: 10px;
//                     border: 2px solid #f1f5f9;
//                 }

//                 ::-webkit-scrollbar-thumb:hover {
//                     background: linear-gradient(180deg, #2563eb, #1d4ed8);
//                 }

//                 /* Firefox */
//                 * {
//                     scrollbar-width: thin;
//                     scrollbar-color: #3b82f6 #f1f5f9;
//                 }

//                 /* Smooth transitions */
//                 .mobile-menu-enter {
//                     animation: slideIn 0.3s ease-out;
//                 }

//                 @keyframes slideIn {
//                     from {
//                         transform: translateY(100%);
//                         opacity: 0;
//                     }
//                     to {
//                         transform: translateY(0);
//                         opacity: 1;
//                     }
//                 }
//             `}</style>

//             {/* Mobile Menu Button */}
//             {isMobile && navBarPos !== 'none' && (
//                 <button
//                     onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//                     className="fixed top-4 right-4 z-50 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
//                     aria-label="Toggle menu"
//                 >
//                     {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
//                 </button>
//             )}

//             {/* Mobile Menu Overlay */}
//             {isMobile && isMobileMenuOpen && (
//                 <>
//                     <div 
//                         className="fixed inset-0 bg-transparent bg-opacity-50 z-40"
//                         onClick={() => setIsMobileMenuOpen(false)}
//                     />
//                     <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl z-50 mobile-menu-enter">
//                         <div className="p-6 max-h-96 overflow-y-auto">
//                             <div className="flex items-center justify-between mb-6">
//                                 <h3 className="text-lg font-bold text-gray-800">Navigation</h3>
//                                 <div className="w-12 h-1 bg-gray-300 rounded-full" />
//                             </div>
//                             <div className="grid grid-cols-2 gap-3">
//                                 {navItems.map((item) => (
//                                     <button
//                                         key={item.id}
//                                         onClick={() => scrollToSection(item.id)}
//                                         className={`p-4 rounded-xl text-left transition-all ${
//                                             activeSection === item.id
//                                                 ? 'bg-blue-600 text-white shadow-lg scale-105'
//                                                 : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
//                                         }`}
//                                     >
//                                         <div className="text-2xl mb-2">{item.icon}</div>
//                                         <div className="font-semibold text-sm">{item.name}</div>
//                                     </button>
//                                 ))}
//                             </div>
//                         </div>
//                     </div>
//                 </>
//             )}

//             {/* Desktop Navbar */}
//             {navBarPos !== 'none' && (
//                 <nav className={getNavbarStyles()}>
//                     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
//                         <div className={getNavContainerStyles()}>
//                             <div className={getNavItemsWrapperStyles()}>
//                                 {navItems.map((item) => (
//                                     <button
//                                         key={item.id}
//                                         onClick={() => scrollToSection(item.id)}
//                                         className={getButtonStyles(activeSection === item.id)}
//                                         title={item.name}
//                                     >
//                                         <span className={navBarPos === 'left' || navBarPos === 'right' ? 'text-lg mb-1' : 'mr-1'}>
//                                             {item.icon}
//                                         </span>
//                                         {(navBarPos === 'top' || navBarPos === 'bottom') && item.name}
//                                         {(navBarPos === 'left' || navBarPos === 'right') && (
//                                             <span className="hidden xl:block">{item.name.split(' ')[0]}</span>
//                                         )}
//                                     </button>
//                                 ))}
//                             </div>
//                         </div>
//                     </div>
//                 </nav>
//             )}

//             {/* Main Content */}
//             <main className={getMainPadding()}>
//                 {sortedSections.map(config => {
//                     const { section_id, template } = config;
//                     const section = allSections.find(s => s.id === section_id);
//                     const SectionComponent = section?.component;

//                     if (!SectionComponent) {
//                         return (
//                             <div 
//                                 key={section_id} 
//                                 id={section_id}
//                                 className="min-h-screen flex items-center justify-center bg-slate-100 text-center p-4"
//                             >
//                                 <div>
//                                     <h2 className="text-2xl font-bold text-slate-700">Missing Component</h2>
//                                     <p className="text-slate-500">
//                                         The component for the "{section?.name}" section could not be found.
//                                     </p>
//                                 </div>
//                             </div>
//                         );
//                     }

//                     return (
//                         <div key={section_id} id={section_id}>
//                             <SectionComponent activeTemplate={template} />
//                         </div>
//                     );
//                 })}
//             </main>

//             {/* Scroll to Top Button */}
//             {showScrollTop && (
//                 <button
//                     onClick={scrollToTop}
//                     className={`fixed ${getScrollTopPosition()} bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-50`}
//                     aria-label="Scroll to top"
//                 >
//                     <ArrowUp size={24} />
//                 </button>
//             )}
//         </div>
//     );
// };

// export default PortfolioRenderPage;


import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowUp, Menu, X } from 'lucide-react';
import { fetchPortfolioSectionData,fetchPortfolioContent } from './services/portfolioService';

// Import Section Demo templates
import HeroDemo from './templates/hero/hero_page';
import AboutDemo from './templates/about/about_page';
import ProjectsDemo from './templates/projects/project_page';
import SkillsDemo from './templates/skills/skills_page';
import ContactDemo from './templates/contact/contact_page';
import ExperienceDemo from './templates/experience/experience_page';
import EducationDemo from './templates/education/education_page';
import CertificatesDemo from './templates/certifacations/certification_page';

const PortfolioRenderPage = () => {
    const { username } = useParams(); // Get username from URL

    // State for portfolio config, loading, and errors
    const [config, setConfig] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [portfolioData, setPortfolioData] = useState(null);


    // Original component state
    const [activeSection, setActiveSection] = useState('hero');
    const [showScrollTop, setShowScrollTop] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    // Fetch sectionData when the component mounts or username changes
    // useEffect(() => {
    //     const loadData = async () => {
    //         if (!username) return;

    //         setLoading(true);
    //         setError(null);
    //         try {
    //             const sectionData = await fetchPortfolioSectionData(username);
    //             setConfig({
    //                 navBarPos: sectionData.navBarPos || 'bottom',
    //                 portfolioConfig: sectionData.portfolioTemplateConfig || []
    //             });
    //         } catch (err) {
    //             setError(err.message);
    //         } finally {
    //             setLoading(false);
    //         }
    //     };

    //     loadData();
    // }, [username]);

    useEffect(() => {
    const loadData = async () => {
        if (!username) return;

        setLoading(true);
        setError(null);

        try {
            // Fetch both template config and portfolio content in parallel
            const [templateData, contentData] = await Promise.all([
                fetchPortfolioSectionData(username),      // Fetches navBarPos, etc.
                fetchPortfolioContent(username)    // Fetches hero, about, skills data, etc.
            ]);

            // Set the template configuration state
            setConfig({
                navBarPos: templateData.navBarPos || 'bottom',
                portfolioConfig: templateData.portfolioTemplateConfig || []
            });

            // Set the portfolio content state
            setPortfolioData(contentData);

        } catch (err) {
            setError(err.message || 'Failed to load portfolio data.');
        } finally {
            setLoading(false);
        }
    };

    loadData();
    }, [username]);

    // Use fetched config or default values to avoid errors during initial render
    const navBarPos = config?.navBarPos || 'bottom';
    const portfolioConfig = config?.portfolioConfig || [];

    const allSections = [
        { id: 'hero', name: 'Hero', icon: '🚀', component: HeroDemo },
        { id: 'about', name: 'About Me', icon: '👤', component: AboutDemo },
        { id: 'skills', name: 'Skills', icon: '⚡', component: SkillsDemo },
        { id: 'projects', name: 'Projects', icon: '💼', component: ProjectsDemo },
        { id: 'experience', name: 'Experience', icon: '🎯', component: ExperienceDemo },
        { id: 'education', name: 'Education', icon: '🎓', component: EducationDemo },
        { id: 'certificates', name: 'Certificates', icon: '🏆', component: CertificatesDemo },
        { id: 'contact', name: 'Contact', icon: '📧', component: ContactDemo }
    ];

    const sortedSections = [...portfolioConfig].sort((a, b) => a.order - b.order);

    const navItems = sortedSections.map(configItem => {
        const section = allSections.find(s => s.id === configItem.section_id);
        return {
            id: configItem.section_id,
            name: section?.name || configItem.section_id,
            icon: section?.icon || '📄'
        };
    });

    // Check if device is mobile
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    // Handle scroll events
    useEffect(() => {
        const handleScroll = () => {
            setShowScrollTop(window.scrollY > 300);

            // Auto-hide mobile menu on scroll
            if (isMobile && isMobileMenuOpen) {
                setIsMobileMenuOpen(false);
            }

            const sections = sortedSections.map(config => config.section_id);
            for (const sectionId of sections) {
                const element = document.getElementById(sectionId);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= 100 && rect.bottom >= 100) {
                        setActiveSection(sectionId);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [sortedSections, isMobile, isMobileMenuOpen]);

    // Get navbar styles based on position
    const getNavbarStyles = () => {
        if (isMobile) return 'hidden'; // Hide desktop navbar on mobile
        
        const baseStyles = 'fixed bg-white shadow-lg z-50';
        const positions = {
            top: 'top-0 left-0 right-0',
            bottom: 'bottom-0 left-0 right-0',
            left: 'top-0 left-0 bottom-0 w-20',
            right: 'top-0 right-0 bottom-0 w-20'
        };
        return `${baseStyles} ${positions[navBarPos] || positions.bottom}`;
    };

    const getNavContainerStyles = () => {
        if (navBarPos === 'left' || navBarPos === 'right') {
            return 'flex flex-col items-center justify-center h-full py-4';
        }
        return 'flex justify-center items-center h-16';
    };

    const getNavItemsWrapperStyles = () => {
        if (navBarPos === 'left' || navBarPos === 'right') {
            return 'flex flex-col space-y-2 overflow-y-auto';
        }
        return 'flex space-x-1 overflow-x-auto';
    };

    const getMainPadding = () => {
        if (navBarPos === 'none') return '';
        if (isMobile) return ''; // No padding on mobile
        
        const paddings = {
            top: 'pt-16',
            bottom: 'pb-16',
            left: 'pl-20',
            right: 'pr-20'
        };
        return paddings[navBarPos] || 'pb-16';
    };

    const getScrollTopPosition = () => {
        if (isMobile) return 'bottom-20 right-4';
        if (navBarPos === 'none') return 'bottom-8 right-8';
        
        const positions = {
            top: 'bottom-8 right-8',
            bottom: 'bottom-20 right-8',
            left: 'bottom-8 right-8',
            right: 'bottom-8 right-28'
        };
        return positions[navBarPos] || 'bottom-20 right-8';
    };

    const getButtonStyles = (isActive) => {
        const baseStyles = 'font-medium transition-colors';
        const activeStyles = isActive ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100';
        
        if (navBarPos === 'left' || navBarPos === 'right') {
            return `${baseStyles} ${activeStyles} p-3 rounded-lg flex flex-col items-center text-xs`;
        }
        return `${baseStyles} ${activeStyles} px-4 py-2 rounded-lg text-sm whitespace-nowrap`;
    };

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            const offset = (navBarPos === 'top' && !isMobile) ? 80 : 0;
            const elementPosition = element.getBoundingClientRect().top + window.scrollY;
            window.scrollTo({
                top: elementPosition - offset,
                behavior: 'smooth'
            });
        }
        // Close mobile menu after navigation
        if (isMobile) {
            setIsMobileMenuOpen(false);
        }
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    // Conditional rendering for loading and error states
    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <h2 className="text-xl font-semibold">Loading Portfolio...</h2>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-red-50">
                <div className="text-center p-8 border border-red-200 rounded-lg">
                    <h2 className="text-xl font-bold text-red-700">Error Loading Portfolio</h2>
                    <p className="text-red-500 mt-2">{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen">
            {/* Custom Scrollbar Styles */}
            <style>{`
                /* Webkit browsers (Chrome, Safari, Edge) */
                ::-webkit-scrollbar {
                    width: 12px;
                    height: 12px;
                }

                ::-webkit-scrollbar-track {
                    background: #f1f5f9;
                    border-radius: 10px;
                }

                ::-webkit-scrollbar-thumb {
                    background: linear-gradient(180deg, #3b82f6, #2563eb);
                    border-radius: 10px;
                    border: 2px solid #f1f5f9;
                }

                ::-webkit-scrollbar-thumb:hover {
                    background: linear-gradient(180deg, #2563eb, #1d4ed8);
                }

                /* Firefox */
                * {
                    scrollbar-width: thin;
                    scrollbar-color: #3b82f6 #f1f5f9;
                }

                /* Smooth transitions */
                .mobile-menu-enter {
                    animation: slideIn 0.3s ease-out;
                }

                @keyframes slideIn {
                    from {
                        transform: translateY(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateY(0);
                        opacity: 1;
                    }
                }
            `}</style>

            {/* Mobile Menu Button */}
            {isMobile && navBarPos !== 'none' && (
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="fixed top-4 right-4 z-50 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
                    aria-label="Toggle menu"
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            )}

            {/* Mobile Menu Overlay */}
            {isMobile && isMobileMenuOpen && (
                <>
                    <div 
                        className="fixed inset-0 bg-transparent bg-opacity-50 z-40"
                        onClick={() => setIsMobileMenuOpen(false)}
                    />
                    <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl z-50 mobile-menu-enter">
                        <div className="p-6 max-h-96 overflow-y-auto">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-lg font-bold text-gray-800">Navigation</h3>
                                <div className="w-12 h-1 bg-gray-300 rounded-full" />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                {navItems.map((item) => (
                                    <button
                                        key={item.id}
                                        onClick={() => scrollToSection(item.id)}
                                        className={`p-4 rounded-xl text-left transition-all ${
                                            activeSection === item.id
                                                ? 'bg-blue-600 text-white shadow-lg scale-105'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                    >
                                        <div className="text-2xl mb-2">{item.icon}</div>
                                        <div className="font-semibold text-sm">{item.name}</div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </>
            )}

            {/* Desktop Navbar */}
            {navBarPos !== 'none' && (
                <nav className={getNavbarStyles()}>
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
                        <div className={getNavContainerStyles()}>
                            <div className={getNavItemsWrapperStyles()}>
                                {navItems.map((item) => (
                                    <button
                                        key={item.id}
                                        onClick={() => scrollToSection(item.id)}
                                        className={getButtonStyles(activeSection === item.id)}
                                        title={item.name}
                                    >
                                        <span className={navBarPos === 'left' || navBarPos === 'right' ? 'text-lg mb-1' : 'mr-1'}>
                                            {item.icon}
                                        </span>
                                        {(navBarPos === 'top' || navBarPos === 'bottom') && item.name}
                                        {(navBarPos === 'left' || navBarPos === 'right') && (
                                            <span className="hidden xl:block">{item.name.split(' ')[0]}</span>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </nav>
            )}

            {/* Main Content */}
            <main className={getMainPadding()}>
                {sortedSections.map(config => {
                    const { section_id, template } = config;
                    const section = allSections.find(s => s.id === section_id);
                    const SectionComponent = section?.component;

                    if (!SectionComponent) {
                        return (
                            <div 
                                key={section_id} 
                                id={section_id}
                                className="min-h-screen flex items-center justify-center bg-slate-100 text-center p-4"
                            >
                                <div>
                                    <h2 className="text-2xl font-bold text-slate-700">Missing Component</h2>
                                    <p className="text-slate-500">
                                        The component for the "{section?.name}" section could not be found.
                                    </p>
                                </div>
                            </div>
                        );
                    }

                    return (
                        <div key={section_id} id={section_id}>
                            <SectionComponent activeTemplate={template} portfolioData={portfolioData} />
                        </div>
                    );
                })}
            </main>

            {/* Scroll to Top Button */}
            {showScrollTop && (
                <button
                    onClick={scrollToTop}
                    className={`fixed ${getScrollTopPosition()} bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-50`}
                    aria-label="Scroll to top"
                >
                    <ArrowUp size={24} />
                </button>
            )}
        </div>
    );
};

export default PortfolioRenderPage;