import React from 'react';

const projects = [
  {
    title: "Uddom E-commerce Ecosystem",
    category: "Full-Stack & PM",
    description: "Managed the end-to-end development lifecycle for a personal startup venture. Awarded 'Idea to Implementation' by Startup Chattogram.",
    features: ["Admin Dashboard", "Inventory Tracking", "Payment Integration"],
    tech: ["React", "Node.js", "Express", "MongoDB"],
    link: "#"
  },
  {
    title: "Itir Home - Perfume Brand",
    category: "Digital Project Coordination",
    description: "Collaborated with the client to define brand UI requirements and delivered a custom e-commerce experience tailored for the perfume niche.",
    features: ["UI/UX Design", "Client Coordination", "Scope Management"],
    tech: ["React", "Tailwind CSS", "Figma"],
    link: "#"
  },
  {
    title: "Digital Advertising Operations",
    category: "Executive Role @ SEBPO",
    description: "Coordinating international digital campaigns with 100% adherence to strict deadlines and quality standards.",
    features: ["Campaign Tracking", "Global Client Support", "SLA Management"],
    tech: ["CRM Tools", "Helpdesk", "MS Excel"],
    link: "#"
  }
];

const ProjectsPage = () => {
  return (
    <div className="pt-32 pb-20 px-6 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-black text-slate-900 mb-4 uppercase">Project Portfolio</h1>
        <p className="text-slate-500 mb-12 max-w-2xl text-lg italic">
          A showcase of managed products, digital operations, and full-stack implementations.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <div key={i} className="group border border-slate-100 rounded-3xl p-8 hover:bg-slate-50 transition-all hover:-translate-y-2">
              <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase mb-6 inline-block">
                {p.category}
              </span>
              <h3 className="text-xl font-black mb-4 group-hover:text-emerald-600 transition-colors">{p.title}</h3>
              <p className="text-slate-600 text-sm mb-6 leading-relaxed">{p.description}</p>
              
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {p.tech.map(t => <span key={t} className="text-[10px] bg-white border border-slate-200 px-2 py-1 rounded font-bold text-slate-400">{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;