import React, { useState, useEffect } from 'react';

const projects = [
  {
    title: "Uddom E-commerce Ecosystem",
    category: "Full-Stack & PM",
    description: "Managed the end-to-end development lifecycle for a personal startup venture. Awarded 'Idea to Implementation' by Startup Chattogram.",
    fullDescription: "Uddom is a comprehensive e-commerce ecosystem built from scratch. As the Lead PM and Developer, I orchestrated the entire product lifecycle from ideation to deployment. The platform balances a seamless customer storefront with a complex admin dashboard designed for efficient inventory and order routing.",
    impact: "Successfully mapped business requirements to technical architecture, winning the Startup Chattogram award.",
    features: ["Admin Dashboard", "Real-time Inventory Tracking", "Secure Payment Integration", "Agile Sprint Planning"],
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind"],
    link: "#"
  },
  {
    title: "Itir Home - Perfume Brand",
    category: "Digital Project Coordination",
    description: "Collaborated with the client to define brand UI requirements and delivered a custom e-commerce experience tailored for the perfume niche.",
    fullDescription: "Acted as the bridge between the client's business vision and the technical execution. I gathered UI/UX requirements for 'Itir Home', planned the development phases, and ensured the final digital storefront accurately represented their premium perfume brand identity.",
    impact: "Delivered the project within the agreed timeline, ensuring 100% alignment with client scope.",
    features: ["Custom UI/UX Design", "Client Coordination & Reporting", "Scope Management", "Mobile-First Layout"],
    tech: ["React", "Tailwind CSS", "Figma", "Trello"],
    link: "#"
  },
  {
    title: "Digital Advertising Operations",
    category: "Executive Role @ SEBPO",
    description: "Coordinating international digital campaigns with 100% adherence to strict deadlines and quality standards.",
    fullDescription: "Managing complex digital advertising operations for global clients. My role involves continuous coordination with international stakeholders, monitoring campaign health, and troubleshooting delivery issues within a fast-paced environment.",
    impact: "Consistently maintaining high SLA adherence and error-free execution during intensive roster shifts.",
    features: ["Campaign Tracking & QA", "Global Client Support", "SLA Management", "Risk Mitigation"],
    tech: ["CRM Tools", "Helpdesk Systems", "MS Excel", "Data Analytics"],
    link: "#"
  }
];

const ProjectsPage = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [selectedProject]);

  return (
    <div className="pt-32 pb-20 px-6 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-black text-slate-900 mb-4 uppercase tracking-tight flex items-center gap-4">
          <span className="w-10 h-1 bg-emerald-600"></span>
          Project Portfolio
        </h1>
        <p className="text-slate-500 mb-12 max-w-2xl text-lg font-medium">
          A showcase of managed products, digital operations, and full-stack implementations.
        </p>

        {/* --- PROJECT GRID --- */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <div 
              key={i} 
              onClick={() => setSelectedProject(p)}
              className="group bg-white border border-slate-200 rounded-[2rem] p-8 hover:shadow-2xl hover:border-emerald-100 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase mb-6 inline-block tracking-widest">
                  {p.category}
                </span>
                <h3 className="text-xl font-black text-slate-900 mb-4 group-hover:text-emerald-600 transition-colors leading-tight">
                  {p.title}
                </h3>
                <p className="text-slate-500 text-sm mb-8 leading-relaxed line-clamp-3">
                  {p.description}
                </p>
              </div>
              
              <div className="flex items-center justify-between border-t border-slate-50 pt-4 mt-auto">
                <div className="flex flex-wrap gap-2 overflow-hidden h-6">
                  {p.tech.slice(0, 2).map(t => (
                    <span key={t} className="text-[10px] bg-slate-50 border border-slate-100 px-2 py-0.5 rounded font-bold text-slate-400">
                      {t}
                    </span>
                  ))}
                  {p.tech.length > 2 && <span className="text-[10px] text-slate-400 font-bold">+{p.tech.length - 2}</span>}
                </div>
                <span className="text-emerald-600 bg-emerald-50 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- PROJECT MODAL (POP-UP) --- */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop Overlay */}
          <div 
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" 
            onClick={() => setSelectedProject(null)}
          ></div>
          
          {/* Modal Content Box */}
          <div className="relative bg-white rounded-[2rem] w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            
            {/* Close Button */}
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 p-2 bg-slate-100 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded-full transition-colors z-10"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>

            {/* Modal Header */}
            <div className="p-8 sm:p-12 border-b border-slate-100 bg-slate-50/50">
              <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-3 inline-block">
                {selectedProject.category}
              </span>
              <h2 className="text-3xl font-black text-slate-900 leading-tight">
                {selectedProject.title}
              </h2>
            </div>

            {/* Modal Body */}
            <div className="p-8 sm:p-12 space-y-10">
              
              {/* Overview */}
              <div>
                <h4 className="text-xs font-black uppercase text-slate-400 tracking-widest mb-4">Project Overview</h4>
                <p className="text-slate-600 leading-relaxed text-lg">
                  {selectedProject.fullDescription}
                </p>
              </div>

              {/* Impact / Results */}
              <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
                <h4 className="text-xs font-black uppercase text-emerald-700 tracking-widest mb-2">Business Impact</h4>
                <p className="text-emerald-900 font-medium">
                  {selectedProject.impact}
                </p>
              </div>

              {/* Features & Tech Stack Grid */}
              <div className="grid sm:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xs font-black uppercase text-slate-400 tracking-widest mb-4">Key Responsibilities & Features</h4>
                  <ul className="space-y-3">
                    {selectedProject.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-600 text-sm font-medium">
                        <svg className="w-5 h-5 text-emerald-500 shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-xs font-black uppercase text-slate-400 tracking-widest mb-4">Technologies & Tools</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((t, i) => (
                      <span key={i} className="text-xs bg-white border border-slate-200 px-3 py-1.5 rounded-lg font-bold text-slate-500 shadow-sm">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Area */}
              <div className="pt-6 flex justify-end gap-4">
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest text-slate-400 hover:bg-slate-100 transition-colors"
                >
                  Close
                </button>
                <a 
                  href={selectedProject.link} 
                  className="bg-slate-900 text-white px-8 py-3 rounded-full font-black text-xs uppercase tracking-widest hover:bg-emerald-600 transition-colors shadow-lg flex items-center gap-2"
                >
                  View Live Project
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                </a>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectsPage;