import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { Menu, X, Download } from 'lucide-react';

const navLinks = [
  { name: 'About', to: 'about' },
  { name: 'Skills', to: 'skills' },
  { name: 'Experience', to: 'experience' },
  { name: 'Projects', to: 'projects' },
  { name: 'Certifications', to: 'certifications' },
  { name: 'Contact', to: 'contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold tracking-tight text-charcoal hover:text-orange-500 transition-colors">
          Menka<span className="text-orange-500">.</span>
        </a>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              spy={true}
              smooth={true}
              offset={-80}
              duration={500}
              activeClass="bg-orange-500 text-white font-medium"
              className="px-4 py-2 rounded-full text-sm font-medium text-gray-600 hover:text-orange-500 cursor-pointer transition-all hover:bg-orange-50"
            >
              {link.name}
            </Link>
          ))}
          <a 
            href="/resume.pdf" 
            download
            className="ml-4 px-5 py-2 bg-charcoal text-white rounded-full text-sm font-medium hover:bg-orange-500 transition-colors flex items-center space-x-2"
          >
            <span>Resume</span>
            <Download size={14} />
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-charcoal">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-lg py-4 px-4 flex flex-col space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              spy={true}
              smooth={true}
              offset={-80}
              duration={500}
              onClick={() => setIsOpen(false)}
              activeClass="bg-orange-500 text-white"
              className="px-4 py-2 rounded-lg text-base font-medium text-gray-600 cursor-pointer"
            >
              {link.name}
            </Link>
          ))}
          <a 
            href="/resume.pdf" 
            download
            className="px-4 py-2 mt-2 bg-charcoal text-white rounded-lg text-base font-medium text-center flex items-center justify-center space-x-2"
          >
            <span>Download Resume</span>
            <Download size={16} />
          </a>
        </div>
      )}
    </nav>
  );
}
