import React from 'react';
import Hero from '../components/Hero';
import PerformanceChart from '../components/PerformanceChart';

const Home = () => {
  return (
    <div className="pt-20 bg-white">
      {/* 1. Hero Section: Direct Value Proposition */}
      <Hero />
      
      <section className="max-w-6xl mx-auto px-6 py-16 border-t border-slate-100">
        
        {/* 2. Professional Summary: The Elevator Pitch */}
        <div className="mb-20">
          <h2 className="text-2xl font-black text-slate-900 mb-6 uppercase tracking-tight flex items-center gap-3">
            <span className="w-10 h-1 bg-emerald-600"></span> Professional Summary
          </h2>
          <p className="text-slate-600 leading-relaxed text-xl max-w-4xl">
            Detail-oriented and proactive professional with experience managing full-cycle digital projects 
            and a proven track record of excellent performance in remote environments. Combines strong 
            technical expertise in full-stack development with a solid foundation in project coordination, 
            stakeholder communication, and innovative problem-solving.
          </p>
        </div>

        {/* 3. Experience & Data Analytics Grid */}
        <div className="grid lg:grid-cols-3 gap-12 mb-20">
          
          {/* Left Column: Work Experience Timeline */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-black text-slate-900 mb-10 uppercase tracking-tight">Professional Experience</h2>
            
            <div className="space-y-12">
              {/* SEBPO */}
              <div className="relative pl-8 border-l-2 border-slate-900">
                <div className="absolute w-4 h-4 bg-slate-900 rounded-full -left-[9px] top-1 shadow-lg shadow-slate-200"></div>
                <h3 className="text-xl font-black text-slate-900 leading-tight">Executive, Digital Advertising</h3>
                <p className="text-emerald-600 font-bold text-sm mb-4 tracking-wide">SEBPO | Dec 2025 – Present</p>
                <ul className="list-disc list-outside ml-4 text-slate-600 space-y-2 text-sm">
                  <li>Managing digital advertising campaigns for global clients via CRM and Helpdesk tools.</li>
                  <li>Coordinating with international stakeholders to ensure accurate project delivery.</li>
                  <li>Maintaining excellence and high empathy during high-paced night and roster shifts.</li>
                </ul>
              </div>

              {/* Excelerate */}
              <div className="relative pl-8 border-l-2 border-emerald-500">
                <div className="absolute w-4 h-4 bg-emerald-500 rounded-full -left-[9px] top-1 shadow-lg shadow-emerald-200"></div>
                <h3 className="text-xl font-black text-slate-900 leading-tight">Project Management Trainee Intern</h3>
                <p className="text-emerald-600 font-bold text-sm mb-4 tracking-wide">Excelerate (Remote) | Dec 2025 – Jan 2026</p>
                <ul className="list-disc list-outside ml-4 text-slate-600 space-y-2 text-sm">
                  <li>Achieved an outstanding **95% overall evaluation** in a 360-degree feedback assessment.</li>
                  <li>Took full ownership of tasks, acting as a reliable and influential leader for teammates.</li>
                  <li>Mentored colleagues on time-management techniques and innovative problem-solving.</li>
                </ul>
              </div>

              {/* Independent Projects */}
              <div className="relative pl-8 border-l-2 border-slate-200">
                <div className="absolute w-4 h-4 bg-slate-200 rounded-full -left-[9px] top-1"></div>
                <h3 className="text-xl font-black text-slate-900 leading-tight">Digital Project Coordinator & Developer</h3>
                <p className="text-slate-500 font-bold text-sm mb-4 tracking-wide">Independent Projects | 2025 – Present</p>
                <ul className="list-disc list-outside ml-4 text-slate-600 space-y-2 text-sm">
                  <li>Planned and coordinated the "Uddom" full-stack e-commerce ecosystem.</li>
                  <li>Managed custom brand UI requirements and delivery for "Itir Home" (Perfume Brand).</li>
                  <li>Maintained comprehensive project documentation and Agile code repositories.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Verified Performance Dashboard */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-8">
               {/* This is the chart component we created earlier */}
               <PerformanceChart />
               
               <div className="p-6 bg-slate-900 rounded-3xl text-white shadow-xl">
                  <h4 className="text-xs font-black uppercase tracking-widest text-emerald-400 mb-4">Core Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {["Project Planning", "Risk Management", "Agile", "QA", "SLA Management", "React", "Node.js"].map(skill => (
                      <span key={skill} className="px-3 py-1 bg-white/10 rounded-full text-[10px] font-bold border border-white/5">
                        {skill}
                      </span>
                    ))}
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* 4. Education Section: Scientific Foundation */}
        <div className="mb-20">
          <h2 className="text-2xl font-black text-slate-900 mb-10 uppercase tracking-tight text-center">Academic Foundation</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 hover:bg-white hover:shadow-xl transition-all">
              <p className="text-emerald-600 font-black text-xs uppercase mb-2 tracking-widest">B.Sc. in Botany</p>
              <h4 className="font-black text-slate-900 text-lg">Chittagong College</h4>
              <p className="text-sm text-slate-400 italic">National University</p>
              <div className="mt-4 px-3 py-1 bg-emerald-100 text-emerald-800 rounded-lg inline-block text-xs font-black uppercase">CGPA 2.86</div>
            </div>
            
            <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 hover:bg-white hover:shadow-xl transition-all">
              <p className="text-slate-400 font-black text-xs uppercase mb-2 tracking-widest">HSC (Science)</p>
              <h4 className="font-black text-slate-900 text-lg">Khagrachhari Govt. College</h4>
              <p className="text-sm text-slate-400 italic">Group: Science</p>
              <div className="mt-4 px-3 py-1 bg-slate-200 text-slate-800 rounded-lg inline-block text-xs font-black uppercase">GPA 4.08</div>
            </div>

            <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 hover:bg-white hover:shadow-xl transition-all">
              <p className="text-slate-400 font-black text-xs uppercase mb-2 tracking-widest">SSC (Science)</p>
              <h4 className="font-black text-slate-900 text-lg">Natun Kuri Cantonment</h4>
              <h4 className="font-black text-slate-900 text-lg">High School</h4>
              <div className="mt-4 px-3 py-1 bg-slate-200 text-slate-800 rounded-lg inline-block text-xs font-black uppercase">GPA 5.00</div>
            </div>
          </div>
        </div>

        {/* 5. Top Credentials Preview (Trust Signals) */}
        <div className="mb-20 py-12 border-y border-slate-100">
           <div className="flex justify-between items-center mb-10">
              <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Verified Credentials</h2>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">3+ Major Awards</span>
           </div>
           <div className="grid md:grid-cols-4 gap-4">
              {["British Council B2", "Startup Chattogram", "36th Sci-Tech Week 3rd", "Excelerate PM Cert"].map(cert => (
                <div key={cert} className="p-4 bg-white border border-slate-100 rounded-xl text-center shadow-sm">
                   <p className="text-[10px] font-black uppercase text-slate-900">{cert}</p>
                </div>
              ))}
           </div>
        </div>

        {/* 6. Professional References */}
        <div className="py-12">
          <h2 className="text-2xl font-black text-slate-900 mb-10 uppercase tracking-tight text-center">Verified References</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="p-10 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all">
              <h4 className="font-black text-xl text-slate-900">Mr. Atikur Rahman</h4>
              <p className="text-emerald-600 font-bold text-xs uppercase tracking-widest mt-1">Lecturer in Botany, BCS</p>
              <div className="mt-6 pt-6 border-t border-slate-50">
                <p className="text-sm text-slate-400 font-medium">Email: atiqurmd34@gmail.com</p>
                <p className="text-sm text-slate-400 font-medium mt-1">Phone: +880 1309-004550</p>
              </div>
            </div>
            
            <div className="p-10 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all">
              <h4 className="font-black text-xl text-slate-900">Mr. MD Fakhrul Alam</h4>
              <p className="text-emerald-600 font-bold text-xs uppercase tracking-widest mt-1">Managing Director, Cellmate</p>
              <div className="mt-6 pt-6 border-t border-slate-50">
                <p className="text-sm text-slate-400 font-medium">Email: f.alam08@gmail.com</p>
                <p className="text-sm text-slate-400 font-medium mt-1">Location: Chattogram</p>
              </div>
            </div>
          </div>
        </div>

      </section>
    </div>
  );
};

export default Home;