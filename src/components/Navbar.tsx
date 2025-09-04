import React, { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { Menu, X, Users, Code, Award, Mail } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    gsap.fromTo('.navbar', 
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.5 }
    );
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      gsap.to(window, { duration: 1, scrollTo: element, ease: 'power2.inOut' });
    }
    setIsOpen(false);
  };

  return (
    <nav className={`navbar fixed top-4 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-gray-900/80 backdrop-blur-md border border-gray-700/30' 
        : 'bg-gray-800/20 backdrop-blur-sm border border-gray-600/20'
    } rounded-2xl px-6 py-3 w-[95%] max-w-6xl`}>
      <div className="flex items-center justify-between">
        <div 
          className="flex items-center space-x-2 cursor-pointer group"
          onClick={() => scrollToSection('hero')}
        >
          <Code className="h-8 w-8 text-green-400 group-hover:rotate-12 transition-transform duration-300" />
          <span className="text-2xl font-bold text-white">Code<span className="text-green-400">Nerds</span></span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {[
            { name: 'About', id: 'about', icon: Users },
            { name: 'Team', id: 'team', icon: Users },
            { name: 'Projects', id: 'projects', icon: Award },
            { name: 'Contact', id: 'contact', icon: Mail }
          ].map(({ name, id, icon: Icon }) => (
            <button
              key={name}
              onClick={() => scrollToSection(id)}
              className="flex items-center space-x-1 text-gray-300 hover:text-green-400 transition-colors duration-300 group"
            >
              <Icon className="h-4 w-4 group-hover:scale-110 transition-transform duration-300" />
              <span>{name}</span>
            </button>
          ))}
          <a 
            href="/admin" 
            className="bg-green-500 hover:bg-green-600 text-black px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105"
          >
            Admin
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white hover:text-green-400 transition-colors duration-300"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 p-4 bg-gray-800/50 backdrop-blur-md rounded-xl border border-gray-700/30">
          {[
            { name: 'About', id: 'about' },
            { name: 'Team', id: 'team' },
            { name: 'Projects', id: 'projects' },
            { name: 'Contact', id: 'contact' }
          ].map(({ name, id }) => (
            <button
              key={name}
              onClick={() => scrollToSection(id)}
              className="block w-full text-left text-gray-300 hover:text-green-400 py-3 transition-colors duration-300"
            >
              {name}
            </button>
          ))}
          <a 
            href="/admin" 
            className="block w-full mt-2 bg-green-500 hover:bg-green-600 text-black px-4 py-2 rounded-lg font-medium text-center transition-colors duration-300"
          >
            Admin Panel
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;