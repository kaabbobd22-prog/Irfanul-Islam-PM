import React from 'react';

const AboutMe = () => {
  return (
    <div className="pt-32 pb-20 px-6 min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-black text-slate-900 mb-12 uppercase tracking-tighter flex items-center gap-4">
          <span className="w-10 h-1 bg-emerald-600"></span>
          The Journey: Irfanul Islam
        </h1>
        
        <div className="prose prose-slate lg:prose-xl max-w-none">
          <p className="text-lg text-slate-600 leading-relaxed mb-8">
            Starting from a scientific foundation in <span className="font-bold text-slate-900">Botany</span>, I developed a deep appreciation for <span className="font-bold text-slate-900">structured systems</span> and <span className="font-bold text-slate-900">complex lifecycles</span>. This analytical mindset naturally transitioned into the world of Technology and Project Management.
          </p>

          <div className="grid md:grid-cols-2 gap-10 my-16">
            {/* Leadership Card */}
            <div className="bg-emerald-50 p-8 rounded-[2rem] border border-emerald-100 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-emerald-800 font-black mb-4 uppercase text-sm tracking-widest flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                Leadership Roots
              </h3>
              <p className="text-emerald-700 text-sm leading-relaxed">
                As a <span className="font-black text-emerald-900">Rover Scout</span>, I learned the core values of discipline, team coordination, and resourcefulness at the 5th National Power & Energy Camp.
              </p>
            </div>
            
            {/* Academic Card */}
            <div className="bg-slate-900 p-8 rounded-[2rem] text-white shadow-xl hover:shadow-2xl transition-shadow border border-slate-800">
              <h3 className="text-emerald-400 font-black mb-4 uppercase text-sm tracking-widest flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                Academic Excellence
              </h3>
              <p className="text-white/70 text-sm leading-relaxed">
                With a <span className="font-bold text-white">GPA 5.00</span> in SSC and <span className="font-bold text-white">4.08</span> in HSC Science, my background is rooted in logic, accuracy, and attention to detail.
              </p>
            </div>
          </div>

          <h3 className="text-2xl font-black text-slate-900 mb-6 uppercase tracking-tight">Why I Manage Projects</h3>
          <p className="text-slate-600 leading-relaxed text-lg">
            I believe that every project—whether it's a B2B marketplace or an e-commerce brand—is a living ecosystem. My goal is to ensure that these systems are built with precision, delivered on time, and optimized for sustainable growth.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutMe;