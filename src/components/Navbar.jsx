import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import DownloadCV from '../components/DownloadButton';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: 'About Me', path: '/about' },
    { name: 'Certifications', path: '/certifications' },
  ];

  return (
    <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-slate-100 z-[100]">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        
        {/* --- LOGO --- */}
        <Link 
          to="/" 
          className="text-2xl font-black tracking-tighter text-slate-900 hover:opacity-80 transition-opacity"
          onClick={() => setIsOpen(false)}
        >
          IRFANUL<span className="text-emerald-600">.PM</span>
        </Link>

        {/* --- DESKTOP MENU --- */}
        <div className="hidden md:flex gap-10 items-center">
          <div className="flex gap-8 text-[11px] font-bold uppercase tracking-widest text-slate-500">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className="hover:text-emerald-600 transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
          
          <DownloadCV className="bg-slate-900 text-white px-6 py-2.5 rounded-full font-bold text-[11px] uppercase tracking-wider hover:bg-emerald-600 shadow-lg shadow-slate-200" />
        </div>

        {/* --- MOBILE HAMBURGER BUTTON --- */}
        <button 
          className="md:hidden text-slate-900 p-2 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          <div className="w-6 h-5 relative flex flex-col justify-between">
            <span className={`w-full h-0.5 bg-current transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`w-full h-0.5 bg-current transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`}></span>
            <span className={`w-full h-0.5 bg-current transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2.5' : ''}`}></span>
          </div>
        </button>
      </div>

      {/* --- MOBILE SIDEBAR / OVERLAY --- */}
      <div className={`fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-[-1] transition-opacity duration-300 md:hidden ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`} onClick={() => setIsOpen(false)}></div>
      
      <div className={`absolute top-20 left-0 w-full bg-white border-b border-slate-100 shadow-xl md:hidden transition-all duration-300 ease-in-out transform ${isOpen ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0 pointer-events-none'}`}>
        <div className="flex flex-col p-6 gap-6">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              className="text-lg font-black text-slate-900 hover:text-emerald-600 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-slate-100">
            <DownloadCV className="w-full justify-center bg-slate-900 text-white py-4 rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl shadow-emerald-100 active:scale-95 transition-transform" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;