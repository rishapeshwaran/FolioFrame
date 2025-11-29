import {
  User,
  Code,
  FolderOpen,
  Briefcase,
  Mail,
} from 'lucide-react';

// Mock data structure for user information
export const defaultUserData = {
  // ... (paste the entire defaultUserData object here)
  personal: {
    fullName: "John Doe",
    tagline: "Full-Stack Developer | Flutter & MERN Specialist",
    intro: "Passionate developer with 3+ years of experience building scalable web and mobile applications.",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
    resumeUrl: "#"
  },
  about: {
    background: "I'm a full-stack developer with a passion for creating efficient, scalable solutions. I love working with modern technologies and solving complex problems.",
    uniqueValue: "What makes me unique is my ability to bridge the gap between design and functionality, creating user-friendly applications that perform exceptionally well.",
    experience: "3+ Years",
    specialties: ["Web Development", "Mobile Apps", "UI/UX Design"]
  },
  skills: {
    frontend: ["React", "Flutter", "Vue.js", "HTML/CSS", "JavaScript"],
    backend: ["Node.js", "Express", "Python", "MongoDB"],
    tools: ["Git", "Docker", "Firebase", "AWS"]
  },
  projects: [
    {
      id: 1,
      title: "E-commerce Platform",
      description: "Full-stack e-commerce solution with React and Node.js",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=250&fit=crop",
      tech: ["React", "Node.js", "MongoDB"],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      id: 2,
      title: "Flutter Mobile App",
      description: "Cross-platform mobile app for task management",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=250&fit=crop",
      tech: ["Flutter", "Firebase", "Dart"],
      liveUrl: "#",
      githubUrl: "#"
    }
  ],
  experience: [
    {
      title: "Senior Developer",
      company: "Tech Solutions Inc.",
      duration: "2022 - Present",
      description: "Lead development of web applications using React and Node.js"
    }
  ],
  education: [
    {
      degree: "Bachelor of Computer Science",
      institution: "University of Technology",
      year: "2020"
    }
  ],
  contact: {
    email: "john.doe@example.com",
    linkedin: "https://linkedin.com/in/johndoe",
    github: "https://github.com/johndoe",
    twitter: "https://twitter.com/johndoe"
  }
};

// Available section types
export const availableSections = [
  { id: 'hero', name: 'Hero Section', icon: User, description: 'Introduction and main call-to-action' },
  { id: 'about', name: 'About Me', icon: User, description: 'Personal background and highlights' },
  { id: 'skills', name: 'Skills', icon: Code, description: 'Technical skills and expertise' },
  { id: 'projects', name: 'Projects', icon: FolderOpen, description: 'Portfolio showcase' },
  { id: 'experience', name: 'Experience', icon: Briefcase, description: 'Work history and education' },
  { id: 'contact', name: 'Contact', icon: Mail, description: 'Contact form and social links' }
];

// Template options for each section type
export const sectionTemplates = {
  // ... (paste the entire sectionTemplates object here)
  hero: [
    { id: 'hero-centered', name: 'Centered Layout', preview: 'Text and image centered' },
    { id: 'hero-split', name: 'Split Layout', preview: 'Text left, image right' },
    { id: 'hero-minimal', name: 'Minimal', preview: 'Clean and simple design' }
  ],
  about: [
    { id: 'about-card', name: 'Card Style', preview: 'Boxed content with highlights' },
    { id: 'about-text', name: 'Text Focus', preview: 'Paragraph-based layout' }
  ],
  skills: [
    { id: 'skills-grid', name: 'Grid Layout', preview: 'Skills in organized grid' },
    { id: 'skills-categories', name: 'Categorized', preview: 'Skills grouped by type' }
  ],
  projects: [
    { id: 'projects-cards', name: 'Card Grid', preview: 'Project cards in grid' },
    { id: 'projects-list', name: 'List View', preview: 'Detailed list layout' }
  ],
  experience: [
    { id: 'exp-timeline', name: 'Timeline', preview: 'Chronological timeline' },
    { id: 'exp-cards', name: 'Card Layout', preview: 'Experience cards' }
  ],
  contact: [
    { id: 'contact-form', name: 'Form Focus', preview: 'Contact form prominent' },
    { id: 'contact-info', name: 'Info Focus', preview: 'Contact details prominent' }
  ]
};







const mockData = {
  // --- Core Information ---
  fullName: "Alex Johnson",
  tagline: "Full Stack Developer & UI/UX Designer",
  intro: "Crafting beautiful digital experiences with clean code and creative design. I'm passionate about building products that make a real difference in people's lives.",
  photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",

  // --- Status & Location ---
  statusText: "Available for new opportunities",
  location: "San Francisco, CA",

  // --- Links & Files ---
  resumeUrl: "/path/to/alex-johnson-cv.pdf", // Link to the user's resume
  socialLinks: {
    github: "https://github.com/example",
    linkedin: "https://linkedin.com/in/example",
    email: "mailto:alex.johnson@example.com"
  },

  // --- Optional (for badges like in Template 5) ---
  yearsOfExperience: "5+" 
};



const aboutData = {
  // --- Section Headers ---
  sectionTitle: "Get To Know Me",
  sectionHeading: "About Me",
  sectionSubtitle: "Passionate developer crafting digital experiences.",

  // --- Main Content ---
  bio: [
    "Hi! I'm a Full Stack Developer with a passion for creating beautiful, functional web applications. I graduated with a degree in Computer Science and have been building digital solutions for over 5 years.",
    "My journey in tech started when I built my first website at age 15. Since then, I've been continuously learning and evolving, staying up-to-date with the latest technologies and best practices.",
    "When I'm not coding, you can find me contributing to open-source projects, writing technical blogs, or exploring new coffee shops around the city."
  ],
  role: "Full Stack Developer",
  yearsOfExperience: "5+ years",
  resumeUrl: "#", // Placeholder for the actual resume link

  // --- Education ---
  education: {
    degree: "Bachelor of Science in Computer Science",
    university: "University of Technology",
    years: "2015 - 2019",
    details: "Graduated with Honors, GPA: 3.8/4.0"
  },

  // --- Strengths & Passions ---
  qualities: [
    { label: "Problem Solver", desc: "Creative solutions" },
    { label: "Fast Learner", desc: "Quick to adapt" },
    { label: "Detail Oriented", desc: "Excellence focused" },
    { label: "Team Player", desc: "Collaborative spirit" }
  ],
  whatIDo: "I specialize in building scalable web applications using modern technologies like React, Node.js, and cloud platforms. I love turning complex problems into simple, elegant solutions.",
  passionStatement: "Building products that make a real difference in people's lives.",
  
  // --- Areas of Focus ---
  focusAreas: [
    "Web Development",
    "UI/UX Design",
    "Cloud Solutions",
    "Open Source"
  ]
};



