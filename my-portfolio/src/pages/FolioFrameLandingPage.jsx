import React from 'react';
import { useState, useEffect } from 'react';
import { Layers, Zap, Palette, ArrowRight, Github, Twitter, Linkedin, Mail, Lock, User, X, Eye, EyeOff } from 'lucide-react';
import { GoogleLogin } from '@react-oauth/google';
import {jwtDecode} from "jwt-decode"; 
import axios from "axios";
import TemplatesSlider from './TemplateSlider';


const API_BASE_URL = 'http://localhost:3000/api/users';

// Logo Component (No changes)
  const FolioFrameLogo = ({ className }) => (
      <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="none">
        <g clipPath="url(#clip0_105_2)">
          <path d="M25 15H75C80.5228 15 85 19.4772 85 25V75C85 80.5228 80.5228 85 75 85H25C19.4772 85 15 80.5228 15 75V25C15 19.4772 19.4772 15 25 15Z" className="text-gray-200 dark:text-gray-800" fill="currentColor"/>
          <path d="M25 15H75C80.5228 15 85 19.4772 85 25V75C85 80.5228 80.5228 85 75 85H25C19.4772 85 15 80.5228 15 75V25C15 19.4772 19.4772 15 25 15Z" stroke="url(#paint0_linear_105_2)" strokeWidth="10"/>
          <path d="M15 40H58.5C61.8137 40 64.5 42.6863 64.5 46V85" stroke="url(#paint1_linear_105_2)" strokeWidth="10"/>
        </g>
        <defs>
          <linearGradient id="paint0_linear_105_2" x1="15" y1="15" x2="85" y2="85" gradientUnits="userSpaceOnUse">
            <stop className="text-purple-500" stopColor="currentColor"/>
            <stop offset="1" className="text-indigo-500" stopColor="currentColor"/>
          </linearGradient>
          <linearGradient id="paint1_linear_105_2" x1="64.5" y1="40" x2="35.5" y2="81" gradientUnits="userSpaceOnUse">
            <stop className="text-purple-400" stopColor="currentColor"/>
            <stop offset="1" className="text-indigo-400" stopColor="currentColor"/>
          </linearGradient>
          <clipPath id="clip0_105_2"><rect width="100" height="100" fill="white"/></clipPath>
        </defs>
      </svg>
  );

// Reusable Password Input Component (No changes)
const PasswordInput = ({ id, value, onChange, isVisible, onToggleVisibility }) => {
    return (
        <div className="relative group">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
            <input
                id={id}
                type={isVisible ? 'text' : 'password'}
                name={id}
                value={value}
                onChange={onChange}
                placeholder="••••••••"
                required
                className="w-full pl-10 pr-12 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            />
            <button
                type="button"
                onClick={onToggleVisibility}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                aria-label={isVisible ? "Hide password" : "Show password"}
            >
                {isVisible ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
        </div>
    );
};

// Heavily Updated AuthModal Component
const AuthModal = ({ isOpen, onClose, mode }) => {
  const [authMode, setAuthMode] = useState(mode);
  const [signupStep, setSignupStep] = useState('googleAuth'); // 'googleAuth' or 'completeProfile'
  const [formData, setFormData] = useState({ email: '', username: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [passwordVisibility, setPasswordVisibility] = useState({
      password: false,
      confirmPassword: false
  });

  useEffect(() => {
    setAuthMode(mode);
    setFormData({ email: '', username: '', password: '', confirmPassword: '' });
    setPasswordVisibility({ password: false, confirmPassword: false });
    setError('');
    setSignupStep('googleAuth');
  }, [isOpen, mode]);

  if (!isOpen) return null;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const togglePasswordVisibility = (field) => {
    setPasswordVisibility(prev => ({ ...prev, [field]: !prev[field] }));
  };
  
  const switchMode = (newMode) => {
    axios.get("http://localhost:3000").then((res)=>{
      console.log(res);
    }).catch((err)=>{console.log(err)});
    // fetch('http://localhost:3000',{
    //   method: 'GET',
    // });
      setAuthMode(newMode);
      setError('');
      setSignupStep('googleAuth');
      setFormData({ email: '', username: '', password: '', confirmPassword: '' });
  };

  const handleGoogleAuth = () => {
    console.log(`Google Auth for ${authMode}`);
    if (authMode === 'signup') {
        // In a real app, you would get user info from Google here.
        // For this UI mock, we just move to the next step.
        setSignupStep('completeProfile');
    } else {
        console.log('Simulating Google Sign In success');
        onClose(); // Close modal on successful sign-in
    }
  };

  // const handleSubmit = async(e) => {
  //   e.preventDefault();
  //   setError('');

  //   if (authMode === 'signup') {
  //     if (formData.password !== formData.confirmPassword) {
  //       setError('Passwords do not match.');
  //       return;
  //     }
  //     if (formData.password.length < 8) {
  //       setError('Password must be at least 8 characters long.');
  //       return;
  //     }
  //   }
    
  //   try{
  //     console.log("works");
  //     const response = await fetch(baseUrl+"/users/register",{
  //       method:'POST',
  //       headers :{
  //         'Content-Type': 'application/json',
  //       }
  //       username:formData.username,
  //       password:formData.password,
  //       gmail:formData.email
  //     });
  //     console.log()
  //     console.log(response.data);
  //     alert('Registration successful! Please sign in.');
  //     switchMode('signin');
  //   }
  //   catch(error){
  //     console.log(error);
  //   }

  //   console.log(`Submitting for ${authMode}:`, formData);
  //   onClose();
  // };
  const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (authMode === 'signup') {
            if (formData.password !== formData.confirmPassword) {
                return setError('Passwords do not match.');
            }
            if (formData.password.length < 8) {
                return setError('Password must be at least 8 characters long.');
            }
        }

        const endpoint = authMode === 'signup' ? `${API_BASE_URL}/register` : `${API_BASE_URL}/login`;
        
        const payload = authMode === 'signup'
            ? {
                username: formData.username,
                gmail: formData.email,
                password: formData.password,
              }
            : {
                username: formData.username,
                password: formData.password,
              };

        try {
            const response = await axios.post(endpoint, payload);

            const data = await response.data;

            if (!response.ok) {
                // If response is not 2xx, throw an error to be caught by the catch block
                throw new Error(data.message || 'An error occurred.');
            }
            
            // Handle success
            if (authMode === 'signup') {
                console.log(data);
                alert('Registration successful! Please sign in.');
                switchMode('signin');
            } else {
                console.log('Login successful:', data.user);
                alert(`Welcome back, ${data.user.username}!`);
                onClose();
            }

        } catch (err) {
            // This will catch both network errors and the error thrown above.
            setError(err.message);
            console.error('Fetch error:', err.message);
        }
    };
  
  const GoogleButton = ({onClick}) => (
      // <button onClick={onClick} className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-white border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors mb-5">
      //   <svg className="h-5 w-5" viewBox="0 0 24 24">
      //       <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/><path d="M1 1h22v22H1z" fill="none"/>
      //   </svg>
      //   Continue with Google
      // </button>
      <GoogleLogin
      onSuccess={(res)=>{
        const gmailData = jwtDecode(res.credential);
        console.log(gmailData);
        formData.email = gmailData.email;
        console.log(formData)
        
        setSignupStep('completeProfile');
      }}
      onError={()=>{
        console.log("Login Failed")
      }}
      ></GoogleLogin>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 transition-opacity duration-300 animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md relative overflow-hidden transition-transform duration-300 animate-scaleIn flex flex-col max-h-[95vh]">
        <button onClick={onClose} aria-label="Close modal" className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors z-10"><X className="h-6 w-6" /></button>
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-purple-600 to-indigo-600"></div>
        
        <div className="p-6 sm:p-8 overflow-y-auto">
          <div className="flex justify-center mb-4">
            <div className="flex items-center gap-2">
              <FolioFrameLogo className="h-10 w-10" />
              <span className="text-2xl font-bold text-gray-900">FolioFrame</span>
            </div>
          </div>

          {authMode === 'signin' && (
            <>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 text-center mb-1">Welcome Back!</h2>
              <p className="text-gray-600 text-center mb-6">Sign in to access your dashboard</p>
              <GoogleButton onClick={handleGoogleAuth} />
              <div className="relative mb-5">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-300"></div></div>
                <div className="relative flex justify-center text-sm"><span className="px-2 bg-white text-gray-500">OR</span></div>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                  <div className="relative group">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                    <input id="username" type="text" name="username" value={formData.username} onChange={handleInputChange} placeholder="johndoe" required className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"/>
                  </div>
                </div>
                <div>
                  <label htmlFor="password"  className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                  <PasswordInput id="password" value={formData.password} onChange={handleInputChange} isVisible={passwordVisibility.password} onToggleVisibility={() => togglePasswordVisibility('password')} />
                </div>
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2 text-gray-600"><input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"/>Remember me</label>
                  <button type="button" className="text-indigo-600 hover:text-indigo-700 font-medium">Forgot password?</button>
                </div>
                {error && <p className="text-sm text-red-600 text-center font-medium">{error}</p>}
                <button type="submit" className="w-full py-3 px-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">Sign In</button>
              </form>
              <p className="mt-6 text-center text-sm text-gray-600">
                Don't have an account?
                <button onClick={() => switchMode('signup')} className="ml-1 text-indigo-600 hover:text-indigo-700 font-semibold">Sign Up</button>
              </p>
            </>
          )}

          {authMode === 'signup' && signupStep === 'googleAuth' && (
            <>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 text-center mb-1">Create Your Account</h2>
              <p className="text-gray-600 text-center mb-6">Get started by connecting your Google account.</p>
              <GoogleButton onClick={handleGoogleAuth} />
              <p className="text-center text-xs text-gray-500 mb-6">You'll set a username and password in the next step.</p>
              <p className="text-center text-sm text-gray-600">
                Already have an account?
                <button onClick={() => switchMode('signin')} className="ml-1 text-indigo-600 hover:text-indigo-700 font-semibold">Sign In</button>
              </p>
            </>
          )}

          {authMode === 'signup' && signupStep === 'completeProfile' && (
            <>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 text-center mb-1">Complete Your Profile</h2>
              <p className="text-gray-600 text-center mb-6">Set a username and password to secure your account.</p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                  <div className="relative group">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                    <input id="username" type="text" name="username" value={formData.username} onChange={handleInputChange} placeholder="johndoe" required className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"/>
                  </div>
                </div>
                <div>
                  <label htmlFor="password"  className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                  <PasswordInput id="password" value={formData.password} onChange={handleInputChange} isVisible={passwordVisibility.password} onToggleVisibility={() => togglePasswordVisibility('password')} />
                </div>
                <div>
                  <label htmlFor="confirmPassword"  className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
                  <PasswordInput id="confirmPassword" value={formData.confirmPassword} onChange={handleInputChange} isVisible={passwordVisibility.confirmPassword} onToggleVisibility={() => togglePasswordVisibility('confirmPassword')} />
                </div>
                {error && <p className="text-sm text-red-600 text-center font-medium">{error}</p>}
                <button type="submit" className="w-full py-3 px-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">Create Account</button>
              </form>
               <p className="mt-6 text-center text-sm text-gray-600">
                Wrong step?
                <button onClick={() => switchMode('signin')} className="ml-1 text-indigo-600 hover:text-indigo-700 font-semibold">Go to Sign In</button>
              </p>
            </>
          )}

        </div>
      </div>
    </div>
  );
};


// Main Landing Page Component (No changes from here)
const FolioFrameLandingPage = () => {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('signin');

  const openAuthModal = (mode) => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  return (
    <div className="bg-gray-50 text-gray-800 font-sans antialiased">
        <header className="py-5 px-4 sm:px-6 lg:px-8 bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-gray-200">
        <div className="container mx-auto flex justify-between items-center">
          <a href="#" className="flex items-center gap-3">
            <FolioFrameLogo className="h-8 w-8" />
            <span className="text-2xl font-bold tracking-tight text-gray-900">FolioFrame</span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            <a href="#features" className="hover:text-indigo-600 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-indigo-600 transition-colors">How It Works</a>
            <a href="#cta" className="hover:text-indigo-600 transition-colors">Get Started</a>
          </nav>
          <div className="flex items-center gap-3">
            <button onClick={() => openAuthModal('signin')} className="hidden md:inline-flex items-center justify-center px-5 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-all">
              Sign In
            </button>
            <button onClick={() => openAuthModal('signup')} className="inline-flex items-center justify-center px-5 py-2 text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg shadow-sm hover:shadow-md hover:from-purple-700 hover:to-indigo-700 transition-all">
              Sign Up
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8">
        <section className="text-center py-20 sm:py-28">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tighter leading-tight">
            Build a stunning developer <br className="hidden md:inline" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-600">portfolio in minutes</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-600">
            FolioFrame guides you with an intuitive wizard to craft a professional portfolio that showcases your skills and projects. No coding required.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
            <button onClick={() => openAuthModal('signup')} className="w-full sm:w-auto flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl shadow-lg hover:shadow-xl hover:from-purple-700 hover:to-indigo-700 transition-all transform hover:scale-105">
              Get Started for Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto flex items-center justify-center px-8 py-4 text-base font-semibold text-gray-700 bg-white rounded-xl shadow-lg ring-1 ring-gray-200 hover:bg-gray-100 hover:ring-gray-300 transition-all">
              <Github className="mr-2 h-5 w-5" />
              View on GitHub
            </a>
          </div>
        </section>

        <section id="features" className="py-20 sm:py-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">Everything you need to stand out</h2>
            <p className="mt-4 max-w-xl mx-auto text-lg text-gray-600">FolioFrame provides the tools to create a polished and professional online presence.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-purple-100 text-purple-600 mb-5"><Layers className="h-6 w-6" /></div>
              <h3 className="text-xl font-semibold text-gray-900">Step-by-Step Wizard</h3>
              <p className="mt-2 text-gray-600">Our guided form makes it effortless to add your information, from projects and skills to work experience.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-indigo-100 text-indigo-600 mb-5"><Zap className="h-6 w-6" /></div>
              <h3 className="text-xl font-semibold text-gray-900">Instant Previews</h3>
              <p className="mt-2 text-gray-600">See your portfolio come to life as you add your data. No more guessing how it will look.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-pink-100 text-pink-600 mb-5"><Palette className="h-6 w-6" /></div>
              <h3 className="text-xl font-semibold text-gray-900">Professional Templates</h3>
              <p className="mt-2 text-gray-600">Choose from a selection of beautifully designed, responsive templates that make your work shine.</p>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="py-20 sm:py-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">Create Your Portfolio in 3 Simple Steps</h2>
            <p className="mt-4 max-w-xl mx-auto text-lg text-gray-600">Go from zero to a published portfolio in no time.</p>
          </div>
          <div className="relative">
            <div className="hidden md:block absolute top-8 left-0 w-full h-0.5 border-t-2 border-dashed border-gray-300"></div>
            <div className="relative grid md:grid-cols-3 gap-12">
              <div className="text-center">
                <div className="relative inline-block bg-gray-50 p-2 rounded-full">
                  <div className="h-16 w-16 mx-auto rounded-full bg-indigo-600 text-white flex items-center justify-center text-2xl font-bold ring-8 ring-gray-50">1</div>
                </div>
                <h3 className="mt-6 text-xl font-semibold text-gray-900">Fill Out the Form</h3>
                <p className="mt-2 text-gray-600">Use our intuitive wizard to enter your details, projects, skills, and experience.</p>
              </div>
              <div className="text-center">
                <div className="relative inline-block bg-gray-50 p-2 rounded-full">
                  <div className="h-16 w-16 mx-auto rounded-full bg-indigo-600 text-white flex items-center justify-center text-2xl font-bold ring-8 ring-gray-50">2</div>
                </div>
                <h3 className="mt-6 text-xl font-semibold text-gray-900">Choose a Template</h3>
                <p className="mt-2 text-gray-600">Select a professional design that best fits your personal brand and style.</p>
              </div>
              <div className="text-center">
                <div className="relative inline-block bg-gray-50 p-2 rounded-full">
                  <div className="h-16 w-16 mx-auto rounded-full bg-indigo-600 text-white flex items-center justify-center text-2xl font-bold ring-8 ring-gray-50">3</div>
                </div>
                <h3 className="mt-6 text-xl font-semibold text-gray-900">Publish & Share</h3>
                <p className="mt-2 text-gray-600">Export your data or deploy your new portfolio to a hosting service of your choice.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="cta" className="bg-white rounded-3xl my-20 sm:my-24 shadow-2xl shadow-purple-100/50 border border-gray-100">
          <div className="px-6 py-16 sm:px-16 sm:py-20 lg:px-24 lg:py-24 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">Ready to build your professional brand?</h2>
            <p className="mt-4 max-w-xl mx-auto text-lg text-gray-600">Start creating your portfolio today and land your dream job. It's free and only takes a few minutes.</p>
            <button onClick={() => openAuthModal('signup')} className="mt-8 inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl shadow-lg hover:shadow-xl hover:from-purple-700 hover:to-indigo-700 transition-all transform hover:scale-105">
              Start Building Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </div>
        </section>
      </main>
      <TemplatesSlider></TemplatesSlider>
      <footer className="bg-gray-100 border-t border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-3">
              <FolioFrameLogo className="h-7 w-7" />
              <span className="text-xl font-bold text-gray-900">FolioFrame</span>
            </div>
            <p className="text-sm text-gray-600 order-last md:order-none">&copy; {new Date().getFullYear()} FolioFrame. All Rights Reserved.</p>
            <div className="flex items-center gap-5">
              <a href="#" className="text-gray-500 hover:text-indigo-600 transition-colors"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="text-gray-500 hover:text-indigo-600 transition-colors"><Github className="h-5 w-5" /></a>
              <a href="#" className="text-gray-500 hover:text-indigo-600 transition-colors"><Linkedin className="h-5 w-5" /></a>
            </div>
          </div>
        </div>
      </footer>

      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} mode={authMode} />
    </div>
  );
};

export default FolioFrameLandingPage;

