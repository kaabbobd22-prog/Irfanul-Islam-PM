import React from 'react';

const AboutMe = () => {
  return (
    <div className="pt-32 pb-20 px-6 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-black text-slate-900 mb-12 uppercase tracking-tighter">The Journey: Irfanul Islam</h1>
        
        <div className="prose prose-slate lg:prose-xl">
          <p className="text-lg text-slate-600 leading-relaxed mb-8">
            Starting from a scientific foundation in **Botany**, I developed a deep appreciation for 
            **structured systems** and **complex lifecycles**. This analytical mindset naturally 
            transitioned into the world of Technology and Project Management.
          </p>

          <div className="grid md:grid-cols-2 gap-12 my-16">
            <div className="bg-emerald-50 p-8 rounded-3xl border border-emerald-100">
              <h3 className="text-emerald-800 font-black mb-4 uppercase text-sm tracking-widest">Leadership Roots</h3>
              <p className="text-emerald-700 text-sm">
                As a **Rover Scout**, I learned the core values of discipline, team coordination, and 
                resourcefulness at the 5th National Power & Energy Camp.
              </p>
            </div>
            <div className="bg-slate-900 p-8 rounded-3xl text-white">
              <h3 className="text-emerald-400 font-black mb-4 uppercase text-sm tracking-widest">Academic Excellence</h3>
              <p className="text-white/70 text-sm">
                With a **GPA 5.00** in SSC and **4.08** in HSC Science, my background is rooted in 
                logic, accuracy, and attention to detail.
              </p>
            </div>
          </div>

          <h3 className="text-2xl font-black text-slate-900 mb-6 uppercase">Why I Manage Projects</h3>
          <p className="text-slate-600 leading-relaxed">
            I believe that every project—whether it's a B2B marketplace or an e-commerce brand—is a 
            living ecosystem. My goal is to ensure that these systems are built with precision, 
            delivered on time, and optimized for growth.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutMe;