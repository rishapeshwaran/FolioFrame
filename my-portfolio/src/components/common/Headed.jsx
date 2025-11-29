// src/components/Header.jsx

import React, { useState } from 'react';
import FolioFrameLogo from './FolioFrameLogo';
import { User, LayoutDashboard, Settings, LogOut, Menu, X } from 'lucide-react';

/**
 * A common header component for the application.
 * @param {object} props
 * @param {boolean} props.isLoggedIn - Determines if the user is logged in.
 * @param {object} props.user - User object, e.g., { username: 'Alex', avatarUrl: '...' }.
 * @param {function} props.onLogout - Function to call on logout.
 * @param {function} props.onSignIn - Function to call when Sign In is clicked.
 * @param {function} props.onSignUp - Function to call when Sign Up is clicked.
 */
const Header = ({ isLoggedIn, user, onLogout, onSignIn, onSignUp }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Templates', href: '#' },
    { name: 'Features', href: '#' },
    { name: 'Pricing', href: '#' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo and App Name */}
          <a href="/" className="flex items-center gap-3">
            <FolioFrameLogo className="h-8 w-8" />
            <span className="text-2xl font-bold tracking-tight text-gray-900">FolioFrame</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="hover:text-indigo-600 transition-colors">
                {link.name}
              </a>
            ))}
          </nav>

          {/* Auth Buttons & Profile Dropdown */}
          <div className="flex items-center gap-4">
            {isLoggedIn ? (
              // Profile Dropdown (Logged In)
              <div className="relative">
                <button 
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center justify-center h-10 w-10 rounded-full bg-gray-200 text-gray-600 hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  <User className="h-5 w-5" />
                </button>
                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 ring-1 ring-black ring-opacity-5">
                    <div className="px-4 py-2 text-sm text-gray-700 border-b">
                        <p className="font-semibold">Hi, {user?.username || 'User'}</p>
                    </div>
                    <a href="/dashboard" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      <LayoutDashboard className="w-4 h-4" /> Dashboard
                    </a>
                    <a href="/settings" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      <Settings className="w-4 h-4" /> Settings
                    </a>
                    <button onClick={onLogout} className="w-full text-left flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      <LogOut className="w-4 h-4" /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              // Auth Buttons (Logged Out)
              <div className="hidden md:flex items-center gap-3">
                <button onClick={onSignIn} className="px-5 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 transition-all">
                  Sign In
                </button>
                <button onClick={onSignUp} className="px-5 py-2 text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg shadow-sm hover:shadow-md transition-all">
                  Sign Up
                </button>
              </div>
            )}

            {/* Mobile Menu Button */}
            <div className="md:hidden">
                <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                    {isMobileMenuOpen ? <X className="h-6 w-6"/> : <Menu className="h-6 w-6"/>}
                </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
            <nav className="flex flex-col gap-4 p-4">
                {navLinks.map((link) => (
                    <a key={link.name} href={link.href} className="text-gray-600 hover:text-indigo-600 px-2 py-1">
                        {link.name}
                    </a>
                ))}
            </nav>
            {!isLoggedIn && (
                 <div className="flex flex-col gap-3 p-4 border-t">
                    <button onClick={onSignIn} className="w-full text-center px-5 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 transition-all">
                        Sign In
                    </button>
                    <button onClick={onSignUp} className="w-full text-center px-5 py-2 text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg shadow-sm hover:shadow-md transition-all">
                        Sign Up
                    </button>
                </div>
            )}
        </div>
      )}
    </header>
  );
};

export default Header;