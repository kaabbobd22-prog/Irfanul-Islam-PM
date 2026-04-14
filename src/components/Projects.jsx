import React from 'react';

const projects = [
  {
    title: "Uddom E-commerce Ecosystem",
    role: "Lead Project Manager & Developer",
    desc: "Managed the full-cycle 'Idea to Implementation' of a MERN-stack platform[cite: 34].",
    tags: ["React", "Node.js", "Agile"],
    status: "Award Winning"
  },
  {
    title: "Digital Advertising Operations",
    role: "Executive at SEBPO",
    desc: "Coordinating with international clients to ensure accurate delivery of requirements[cite: 13, 16].",
    tags: ["Logistics", "Client Support", "CRM"],
    status: "Live"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-black mb-12 flex items-center gap-4">
          <span className="w-8 h-1 bg-emerald-600"></span>
          Delivery Record
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((p, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
              <div className="flex justify-between items-start mb-6">
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase">
                  {p.status}
                </span>
              </div>
              <h3 className="text-xl font-black mb-2 group-hover:text-emerald-600 transition-colors">{p.title}</h3>
              <p className="text-sm font-bold text-slate-400 mb-4">{p.role}</p>
              <p className="text-slate-600 mb-6 line-clamp-2">{p.desc}</p>
              <div className="flex gap-2">
                {p.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-black bg-slate-100 px-2 py-1 rounded uppercase tracking-widest text-slate-500">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;