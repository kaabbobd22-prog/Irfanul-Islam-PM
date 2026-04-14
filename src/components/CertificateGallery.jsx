import React from 'react';

const certificates = [
  { 
    title: "Project Management Internship", 
    img: "/assets/excelerate-cert.jpg", // Placeholder path
    issuer: "Excelerate"
  },
  { 
    title: "Aptis B2 Certification", 
    img: "/assets/british-council.jpg", 
    issuer: "British Council"
  },
  { 
    title: "Startup Achievement", 
    img: "/assets/startup-chattogram.jpg", 
    issuer: "Startup Chattogram"
  }
];

const CertificateGallery = () => {
  return (
    <section className="py-12">
      <div className="grid md:grid-cols-3 gap-6">
        {certificates.map((cert, i) => (
          <div key={i} className="group relative bg-slate-200 aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer shadow-lg">
            {/* Image Placeholder - Tomar real image link ekhane hobe */}
            <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/10 transition-all"></div>
            
            {/* Overlay Info */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-slate-900 to-transparent text-white">
              <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">{cert.issuer}</p>
              <h4 className="font-black text-sm">{cert.title}</h4>
            </div>
            
            {/* Zoom Icon on Hover */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="bg-white text-slate-900 px-4 py-2 rounded-full font-bold text-xs uppercase shadow-xl">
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