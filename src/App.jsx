import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ProjectsPage from './pages/ProjectsPage';
import AboutMe from './pages/AboutMe';
import CertificationsPage from './pages/CertificationsPage';

function App() {
  return (
    <Router>
      <div className="antialiased selection:bg-emerald-100 selection:text-emerald-900 scroll-smooth flex flex-col min-h-screen">
        <Navbar />
        
        {/* Main Content Area */}
        <main className="flex-grow">
          <Routes>
            {/* Page 1: Hero + Full Digital CV + References */}
            <Route path="/" element={<Home />} />
            
            {/* Page 2: Detailed Project Gallery */}
            <Route path="/projects" element={<ProjectsPage />} />
            
            {/* Page 3: Personal Story & Lifecycle */}
            <Route path="/about" element={<AboutMe />} />
            
            {/* Page 4: All Certificates */}
            <Route path="/certifications" element={<CertificationsPage />} />
          </Routes>
        </main>

        <footer className="py-12 px-6 border-t border-slate-100 bg-white">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-left">
              <p className="text-slate-900 font-black tracking-tighter">IRFANUL.PM</p>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">
                Project Management Associate
              </p>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                © 2026 Irfanul Islam • Mohakhali, Dhaka
              </p>
              <p className="text-[10px] text-emerald-600 font-bold mt-1">
                Built with Vite & Tailwind 4.0
              </p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;