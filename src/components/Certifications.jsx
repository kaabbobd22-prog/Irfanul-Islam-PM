import React from 'react';

const certs = [
  {
    title: "Project Management Trainee Feedback",
    issuer: "Excelerate",
    detail: "95% Overall Performance Rating with 'Excellent' in Leadership & Innovation.",
    icon: "📊"
  },
  {
    title: "Aptis General (CEFR B2)",
    issuer: "British Council",
    detail: "Certified Professional Working Proficiency in English (Reading & Writing).",
    icon: "🌍"
  },
  {
    title: "Business Case Solving & Leadership",
    issuer: "10 Minute School",
    detail: "Advanced training in strategic problem-solving and team management.",
    icon: "💡"
  }
];

const Certifications = () => {
  return (
    <section id="certs" className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-black mb-12 flex items-center gap-4 text-slate-900">
          <span className="w-8 h-1 bg-emerald-600"></span>
          Certifications & Credentials
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {certs.map((c, i) => (
            <div key={i} className="p-8 rounded-3xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-xl transition-all group">
              <div className="text-4xl mb-6 group-hover:scale-110 transition-transform inline-block">
                {c.icon}
              </div>
              <h3 className="text-lg font-black text-slate-900 mb-2">{c.title}</h3>
              <p className="text-sm font-bold text-emerald-600 mb-3">{c.issuer}</p>
              <p className="text-sm text-slate-500 leading-relaxed">{c.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;