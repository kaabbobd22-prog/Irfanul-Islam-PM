import React from 'react';

const certificates = [
    // --- Project Management ---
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

const CertificateGallery = () => {
    const openDocument = (url) => {
        window.open(url, '_blank', 'noopener,noreferrer');
    };

    return (
        <section className="py-12 px-6">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {certificates.map((cert, i) => (
                    <div
                        key={i}
                        onClick={() => openDocument(cert.pdfUrl)}
                        className="group relative bg-slate-100 aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200"
                    >
                        {/* --- The actual image tag (Added this!) --- */}
                        <img
                            src={cert.img}
                            alt={cert.title}
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                            onError={(e) => {
                                // Fallback if screenshot is missing
                                e.target.src = "https://placehold.co/600x400/f8fafc/94a3b8?text=Preview+Pending";
                            }}
                        />

                        {/* Dark Overlay that appears on hover */}
                        <div className="absolute inset-0 bg-slate-900/30 group-hover:bg-slate-900/50 transition-all duration-300"></div>

                        {/* Overlay Text Info (Always visible at bottom) */}
                        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent text-white">
                            <p className="text-[10px] font-black uppercase tracking-widest text-emerald-400 mb-1">{cert.issuer}</p>
                            <h4 className="font-black text-sm leading-tight shadow-sm">{cert.title}</h4>
                        </div>

                        {/* Zoom/View Button appearing on center hover */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <span className="bg-white text-slate-900 px-5 py-2.5 rounded-full font-black text-[10px] uppercase tracking-widest shadow-2xl flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" />
                                </svg>
                                View Document
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default CertificateGallery;