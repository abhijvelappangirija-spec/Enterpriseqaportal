
import React, { useState } from 'react';
import { Menu, X, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useAIAssistant } from '@/contexts/AIAssistantContext';
import logo from '/logo.png';

import chicosLogo from '/brands/Chicos.png';
import whbmLogo from '/brands/WHBM.png';
import somaLogo from '/brands/Soma.png';
import talbotsLogo from '/brands/Talbots.png';
import loftLogo from '/brands/Loft.png';
import annTaylorLogo from '/brands/AnnTaylor.png';
import havenLogo from '/brands/Haven.png';
import lbLogo from '/brands/LB.png';


interface HeaderProps {
  selectedBrand?: string;
}

export const Header: React.FC<HeaderProps> = ({ selectedBrand = "whbm" }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { toggle } = useAIAssistant();
  const brandLogos: Record<string, string> = {
    chicos: chicosLogo,
    whbm: whbmLogo,
    soma: somaLogo,
    talbots: talbotsLogo,
    loft: loftLogo,
    anntaylor: annTaylorLogo,
    haven: havenLogo,
    lb: lbLogo,
  };
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleNavigation = (path: string) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left side - Hamburger Menu and Knitwell Automation Matrix text */}
          <div className="flex items-center space-x-3">
            <button
              onClick={toggleMenu}
              className="text-gray-300 hover:text-white p-2 rounded-md hover:bg-gray-800 transition-colors duration-200"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
            <span className="text-sm font-semibold text-white hidden sm:block">Knitwell QA enterprise Dashboard</span>
              {selectedBrand && brandLogos[selectedBrand] && (
              <img
                src={brandLogos[selectedBrand]}
                alt={`${selectedBrand} logo`}
                className="h-7 w-auto"
              />
            )}
          </div>

          {/* Center - Logo only */}
          <div className="flex items-center justify-center absolute left-1/2 transform -translate-x-1/2">
            <img src={logo} alt="Logo" className="h-10 w-auto" />
          </div>

          {/* Right side - AI Chat and Auth buttons */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* <Button
              variant="ghost"
              onClick={toggle}
              className="text-gray-300 hover:text-white hover:bg-gray-800 transition-colors duration-200 text-sm sm:text-base px-2 sm:px-4"
              title="Open AI Assistant"
            >
              <MessageSquare className="h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline">AI Assistant</span>
            </Button> */}
            <span className="text-sm font-semibold text-white hidden sm:block">Hi   Saravana Kumar</span>
            {/* <Button
              variant="ghost"
              className="text-gray-300 hover:text-white hover:bg-gray-800 transition-colors duration-200 text-sm sm:text-base px-2 sm:px-4"
            >
              Login
            </Button> */}
            {/* <Button
              className="bg-blue-600 hover:bg-blue-700 text-white transition-colors duration-200 text-sm sm:text-base px-2 sm:px-4"
            >
              Sign Up
            </Button> */}
          </div>
        </div>
      </div>

      {/* Mobile/Hamburger Menu Dropdown */}
      {isMenuOpen && (
        <div className="absolute top-16 left-0 right-0 bg-gray-900 border-b border-gray-800 shadow-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="py-4 space-y-2">
              <button
                onClick={() => handleNavigation('/')}
                className="block w-full text-left px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded-md transition-colors duration-200"
              >
                Testing Suites
              </button>
              <button
                onClick={() => handleNavigation('/dashboard')}
                className="block w-full text-left px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded-md transition-colors duration-200"
              >
                QA Dashboard
              </button>
              <button
                onClick={() => handleNavigation('/test-data')}
                className="block w-full text-left px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded-md transition-colors duration-200"
              >
                Test Data Generator
              </button>
              <button
                onClick={() => handleNavigation('/planning')}
                className="block w-full text-left px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded-md transition-colors duration-200"
              >
                Release Planner
              </button>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};
