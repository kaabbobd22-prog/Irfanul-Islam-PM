import React from 'react';

const certs = [
  // --- Category 1: Project Management & Leadership ---
  {
        title: "Project Management Trainee Feedback (95%)",
        issuer: "Excelerate",
        detail: "Top evaluation in Ownership, Innovation, Time Management, and Quality.",
        icon: "📊",
        pdfUrl: "/PM-1.pdf"
    },
    {
        title: "Root Cause Analysis: Business Problems",
        issuer: "PMI / LinkedIn Learning",
        detail: "Strategic problem-solving using PMI standards and root cause methodologies.",
        icon: "🔍",
        pdfUrl: "/PM-2.pdf"
    },
    {
        title: "Business Case Solving & Leadership",
        issuer: "10 Minute School",
        detail: "Advanced training in strategic problem-solving and team management.",
        icon: "💡",
        pdfUrl: "/Business Case Solving Certificate (1).pdf" // Update with exact filename
    },

    // --- Category 2: Technical Development (Full-Stack) ---
    {
        title: "Learning ECMAScript 6+ (ES6+)",
        issuer: "LinkedIn Learning",
        detail: "Advanced JS features: Arrow functions, Classes, Modules, and Promises.",
        icon: "⚡",
        pdfUrl: "/ES6+ Learning Certificate (1).pdf"
    },
    {
        title: "JavaScript Essential Training",
        issuer: "LinkedIn Learning",
        detail: "Comprehensive logic and programming foundation in JavaScript.",
        icon: "🟨",
        pdfUrl: "/Java Learning Certificate (1).pdf"
    },
    {
        title: "HTML Essential Training",
        issuer: "LinkedIn Learning",
        detail: "Semantic HTML5 structure and web accessibility standards.",
        icon: "🌐",
        pdfUrl: "/HTML Learning Certificate (1).pdf"
    },
    {
        title: "CSS Essential Training (2023)",
        issuer: "LinkedIn Learning",
        detail: "Modern layout techniques including Flexbox, Grid, and Responsive Design.",
        icon: "🎨",
        pdfUrl: "/CSS.pdf"
    },

    // --- Category 3: Awards, Innovation & Languages ---
    {
        title: "Aptis General (CEFR B2)",
        issuer: "British Council",
        detail: "Certified Professional Working Proficiency in English.",
        icon: "🇬🇧",
        pdfUrl: "/Certificate _5.jpg" // Update with exact filename
    },
    {
        title: "Startup Achievement Award",
        issuer: "Startup Chattogram",
        detail: "Awarded for the successful 'Idea to Implementation' of project Uddom.",
        icon: "🚀",
        pdfUrl: "/Certificate _6.jpg" // Update with exact filename
    },
    {
        title: "3rd Place: Sci-Tech Week",
        issuer: "National Science & Tech Week",
        detail: "Achievement in problem-solving and scientific innovation at the district level.",
        icon: "🔬",
        pdfUrl: "/Certificate _7.jpg" // Update with exact filename
    }
];

const Certifications = () => {
  const openDocument = (url) => {
    // This works for both PDFs and Images (JPG/PNG)
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="certs" className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight flex items-center gap-4">
            <span className="w-10 h-1 bg-emerald-600"></span>
            Professional Certifications
          </h2>
          <p className="text-slate-500 mt-2 font-medium">
            Verified credentials in Project Management, Full-Stack Development, and Business Leadership.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certs.map((c, i) => (
            <div 
              key={i} 
              className="group p-8 rounded-[2.5rem] border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-2xl transition-all duration-500 flex flex-col justify-between h-full"
            >
              <div>
                <div className="text-4xl mb-6 group-hover:scale-110 transition-transform inline-block">
                  {c.icon}
                </div>
                <h3 className="text-lg font-black text-slate-900 mb-2 leading-tight">
                  {c.title}
                </h3>
                <p className="text-[10px] font-black text-emerald-600 mb-4 uppercase tracking-widest bg-emerald-50 px-2 py-1 rounded inline-block">
                  {c.issuer}
                </p>
                <p className="text-sm text-slate-500 leading-relaxed mb-8">
                  {c.detail}
                </p>
              </div>

              <button 
                onClick={() => openDocument(c.pdfUrl)}
                className="w-full py-3.5 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-emerald-600 transition-colors shadow-lg"
              >
                View Document
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;