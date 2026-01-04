"use client";
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const GlassyNavbar = () => {
  const [activeItem, setActiveItem] = useState('Home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = ['Home', 'Profile', 'Projects', 'Skills', 'Experience', 'Contact'];

  const handleItemClick = (item:any) => {
    setActiveItem(item);
    setIsMenuOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4">
        {/* Desktop Navbar */}
        <div className="hidden md:flex backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl shadow-2xl px-6 py-3 justify-center items-center gap-4">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => setActiveItem(item)}
              className={`
                relative px-4 py-2 rounded-xl font-medium text-base
                transition-all duration-300 ease-out
                ${activeItem === item 
                  ? 'text-cyan-400' 
                  : 'text-white/70 hover:text-white'
                }
              `}
              style={{
                textShadow: activeItem === item 
                  ? '0 0 20px rgba(0, 255, 255, 0.8), 0 0 40px rgba(0, 255, 255, 0.5)' 
                  : 'none'
              }}
            >
              {item}
              
              {activeItem === item && (
                <>
                  <div 
                    className="absolute inset-0 rounded-xl blur-xl opacity-50"
                    style={{
                      background: 'linear-gradient(90deg, rgba(0, 255, 255, 0.4), rgba(0, 200, 255, 0.4))',
                      animation: 'pulse 2s ease-in-out infinite'
                    }}
                  />
                  <div 
                    className="absolute inset-0 rounded-xl border-2 border-cyan-400/50"
                    style={{
                      boxShadow: '0 0 15px rgba(0, 255, 255, 0.6), inset 0 0 15px rgba(0, 255, 255, 0.2)'
                    }}
                  />
                </>
              )}
            </button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <div className={`md:hidden w-full flex ${isMenuOpen ? 'justify-center' : 'justify-start'}`}>
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl shadow-2xl px-4 py-3">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white/70 hover:text-cyan-400 transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Slide Menu */}
      <div className={`
          fixed top-0 left-0 h-full w-64 z-40 md:hidden
          backdrop-blur-2xl bg-black/80 border-r border-white/10
          transform transition-transform duration-300 ease-in-out
          ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="flex flex-col pt-24 px-6 gap-2">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => handleItemClick(item)}
              className={`
                relative px-6 py-4 rounded-xl font-medium text-lg text-left
                transition-all duration-300 ease-out
                ${activeItem === item 
                  ? 'text-cyan-400 bg-white/5' 
                  : 'text-white/70 hover:text-white hover:bg-white/5'
                }
              `}
              style={{
                textShadow: activeItem === item 
                  ? '0 0 20px rgba(0, 255, 255, 0.8), 0 0 40px rgba(0, 255, 255, 0.5)' 
                  : 'none'
              }}
            >
              {item}
              
              {activeItem === item && (
                <>
                  <div 
                    className="absolute inset-0 rounded-xl blur-xl opacity-50"
                    style={{
                      background: 'linear-gradient(90deg, rgba(0, 255, 255, 0.4), rgba(0, 200, 255, 0.4))',
                      animation: 'pulse 2s ease-in-out infinite'
                    }}
                  />
                  <div 
                    className="absolute inset-0 rounded-xl border-2 border-cyan-400/50"
                    style={{
                      boxShadow: '0 0 15px rgba(0, 255, 255, 0.6), inset 0 0 15px rgba(0, 255, 255, 0.2)'
                    }}
                  />
                </>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
      
      <style jsx>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 0.5;
          }
          50% {
            opacity: 0.8;
          }
        }
      `}</style>
    </>
  );
};

export default GlassyNavbar;