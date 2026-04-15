import React from 'react';

const certs = [
  // --- Category 1: Project Management & Leadership ---
  {
    title: "Project Management Trainee Feedback (95%)",
    issuer: "Excelerate",
    detail: "Top evaluation in Ownership, Innovation, Time Management, and Quality.",
    previewImg: "/PM-1.jpg", // Screenshot of the PDF needed in public folder
    pdfUrl: "/PM-1.pdf" 
  },
  {
    title: "Root Cause Analysis: Business Problems",
    issuer: "PMI / LinkedIn Learning",
    detail: "Strategic problem-solving using PMI standards and root cause methodologies.",
    previewImg: "/PM-2.jpg", // Screenshot needed
    pdfUrl: "/PM-2.pdf"
  },
  {
    title: "Business Case Solving & Leadership",
    issuer: "10 Minute School",
    detail: "Advanced training in strategic problem-solving and team management.",
    previewImg: "/Business_Case_Solving_Preview.jpg", // Screenshot needed
    pdfUrl: "/Business Case Solving Certificate (1).pdf"
  },

  // --- Category 2: Technical Development (Full-Stack) ---
  {
    title: "Learning ECMAScript 6+ (ES6+)",
    issuer: "LinkedIn Learning",
    detail: "Advanced JS features: Arrow functions, Classes, Modules, and Promises.",
    previewImg: "/ES6_Preview.jpg", // Screenshot needed
    pdfUrl: "/ES6+ Learning Certificate (1).pdf"
  },
  {
    title: "JavaScript Essential Training",
    issuer: "LinkedIn Learning",
    detail: "Comprehensive logic and programming foundation in JavaScript.",
    previewImg: "/Java_Preview.jpg", // Screenshot needed
    pdfUrl: "/Java Learning Certificate (1).pdf"
  },
  {
    title: "HTML Essential Training",
    issuer: "LinkedIn Learning",
    detail: "Semantic HTML5 structure and web accessibility standards.",
    previewImg: "/HTML_Preview.jpg", // Screenshot needed
    pdfUrl: "/HTML Learning Certificate (1).pdf"
  },
  {
    title: "CSS Essential Training (2023)",
    issuer: "LinkedIn Learning",
    detail: "Modern layout techniques including Flexbox, Grid, and Responsive Design.",
    previewImg: "/CSS_Preview.jpg", // Screenshot needed
    pdfUrl: "/CSS.pdf"
  },

  // --- Category 3: Awards, Innovation & Languages ---
  {
    title: "Aptis General (CEFR B2)",
    issuer: "British Council",
    detail: "Certified Professional Working Proficiency in English.",
    previewImg: "/Certificate _5.jpg", // Already a JPG, will show directly!
    pdfUrl: "/Certificate _5.jpg" 
  },
  {
    title: "Startup Achievement Award",
    issuer: "Startup Chattogram",
    detail: "Awarded for the successful 'Idea to Implementation' of project Uddom.",
    previewImg: "/Certificate _6.jpg", // Already a JPG, will show directly!
    pdfUrl: "/Certificate _6.jpg" 
  },
  {
    title: "3rd Place: Sci-Tech Week",
    issuer: "National Science & Tech Week",
    detail: "Achievement in problem-solving and scientific innovation at the district level.",
    previewImg: "/Certificate _7.jpg", // Already a JPG, will show directly!
    pdfUrl: "/Certificate _7.jpg" 
  }
];

const Certifications = () => {
  const openDocument = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="certs" className="py-20 px-6 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight flex items-center gap-4">
            <span className="w-10 h-1 bg-emerald-600"></span>
            Professional Certifications
          </h2>
          <p className="text-slate-500 mt-2 font-medium text-lg">
            Visual proof of my credentials in Project Management, Full-Stack Development, and Business Leadership.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certs.map((c, i) => (
            <div 
              key={i} 
              className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-slate-200 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* --- IMAGE PREVIEW AREA --- */}
              <div 
                className="relative aspect-[1.414/1] bg-slate-100 overflow-hidden cursor-pointer border-b border-slate-100"
                onClick={() => openDocument(c.pdfUrl)}
              >
                {/* Visual Image */}
                <img 
                  src={c.previewImg} 
                  alt={c.title} 
                  className="w-full h-full object-cover object-top group-hover:scale-105 group-hover:blur-[2px] transition-all duration-500"
                  onError={(e) => {
                    // This fallback runs if you haven't added the screenshot JPG yet
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                
                {/* Fallback pattern if image is missing */}
                <div className="hidden absolute inset-0 bg-slate-50 flex-col items-center justify-center text-slate-300 border-b border-slate-100">
                  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="mb-4 opacity-50">
                    <rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>
                  </svg>
                  <span className="font-black uppercase tracking-widest text-xs text-slate-400">Preview Unavailable</span>
                  <span className="text-[10px] text-slate-400 mt-1">Click to view document</span>
                </div>

                {/* Hover Overlay with Button */}
                <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/40 transition-colors duration-300 flex items-center justify-center">
                   <span className="opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 bg-white text-slate-900 px-6 py-3 rounded-full font-black text-[10px] uppercase tracking-widest flex items-center gap-2 shadow-xl transition-all duration-300">
                     <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>
                     </svg>
                     Preview Document
                   </span>
                </div>
              </div>

              {/* --- TEXT DETAILS AREA --- */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <p className="text-[10px] font-black text-emerald-600 mb-3 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full inline-block">
                    {c.issuer}
                  </p>
                  <h3 className="text-lg font-black text-slate-900 mb-2 leading-tight group-hover:text-emerald-600 transition-colors line-clamp-2">
                    {c.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-4 line-clamp-2">
                    {c.detail}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;