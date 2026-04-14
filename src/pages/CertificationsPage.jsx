import React from 'react';

const certifications = [
  {
    title: "360-Degree Feedback Report (95%)",
    issuer: "Excelerate",
    date: "Jan 2026",
    image: "/assets/excelerate-cert.jpg", // public/assets folder-e image rakhbe
    description: "Evaluated on Ownership, Innovation, Time Management, and Quality of Work."
  },
  {
    title: "Aptis General (CEFR B2)",
    issuer: "British Council",
    date: "2025",
    image: "/assets/british-council.jpg",
    description: "Verified professional English proficiency in reading, writing, listening, and speaking."
  },
  {
    title: "Startup Achievement Award",
    issuer: "Startup Chattogram",
    date: "2025",
    image: "/assets/startup-chattogram.jpg",
    description: "Awarded for the successful 'Idea to Implementation' of the Uddom e-commerce project."
  },
  {
    title: "3rd Place: Sci-Tech Week",
    issuer: "National Science & Tech Week",
    date: "2016",
    image: "/assets/scitech-cert.jpg",
    description: "Achievement in problem-solving and scientific innovation at the district level."
  },
  {
    title: "Business Case Solving",
    issuer: "10 Minute School",
    date: "2024",
    image: "/assets/10ms-cert.jpg",
    description: "Leadership excellence and strategic business case analysis certification."
  }
];

const CertificationsPage = () => {
  return (
    <div className="pt-32 pb-20 px-6 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Area */}
        <div className="mb-16 text-center">
          <h1 className="text-4xl font-black text-slate-900 mb-4 uppercase tracking-tighter">Verified Credentials</h1>
          <p className="text-slate-500 max-w-xl mx-auto font-medium">
            A collection of professional certifications and academic awards that validate my expertise in management and technology.
          </p>
        </div>

        {/* Visual Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {certifications.map((cert, i) => (
            <div key={i} className="group bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500">
              
              {/* Image Preview Container */}
              <div className="aspect-[1.414/1] bg-slate-200 overflow-hidden relative">
                {/* Replace with real <img> tag once files are ready */}
                <div className="absolute inset-0 flex items-center justify-center text-slate-400 font-bold uppercase text-xs tracking-widest bg-slate-100 group-hover:bg-white transition-colors">
                  [ {cert.issuer} Document ]
                </div>
                
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-emerald-600/0 group-hover:bg-emerald-600/10 transition-all duration-500 flex items-center justify-center">
                   <button className="bg-white text-slate-900 px-6 py-2 rounded-full font-black text-xs uppercase opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all shadow-xl">
                     View Full Image
                   </button>
                </div>
              </div>

              {/* Content Area */}
              <div className="p-8">
                <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-2">
                  {cert.issuer} • {cert.date}
                </p>
                <h3 className="text-xl font-black text-slate-900 mb-3 leading-tight group-hover:text-emerald-600 transition-colors">
                  {cert.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {cert.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Footer */}
        <div className="mt-20 p-12 bg-slate-900 rounded-[3rem] text-center text-white overflow-hidden relative">
           <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
           <h2 className="text-2xl font-black mb-4">Looking for a verified Project Manager?</h2>
           <p className="text-white/60 mb-8 max-w-lg mx-auto">
             All original documents are available for verification upon request during the interview process.
           </p>
           <button className="bg-emerald-500 hover:bg-emerald-400 text-slate-900 px-10 py-4 rounded-full font-black uppercase text-sm transition-all shadow-lg shadow-emerald-500/20">
             Contact for Verification
           </button>
        </div>

      </div>
    </div>
  );
};

export default CertificationsPage;