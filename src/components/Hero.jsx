import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-block px-4 py-1.5 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
            Verified Project Management Associate
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-[1.1] mb-6">
            Architecting Systems. <br />
            <span className="text-emerald-600">Leading Teams.</span>
          </h1>
          <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
            High-performing Executive at **SEBPO** with a proven track record of 
            **95% efficiency** in remote project coordination and digital advertising.
          </p>

          {/* Verification Dashboard */}
          <div className="grid grid-cols-3 gap-4 border-l-4 border-emerald-600 pl-6 py-2">
            <div>
              <div className="text-3xl font-black text-slate-900">95%</div>
              <div className="text-[10px] font-bold uppercase text-slate-400 tracking-tighter">Overall Rating</div>
            </div>
            <div>
              <div className="text-3xl font-black text-slate-900">100%</div>
              <div className="text-[10px] font-bold uppercase text-slate-400 tracking-tighter">Quality Score</div>
            </div>
            <div>
              <div className="text-3xl font-black text-slate-900">B2</div>
              <div className="text-[10px] font-bold uppercase text-slate-400 tracking-tighter">English CEFR</div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="w-full aspect-square bg-slate-50 rounded-3xl overflow-hidden border border-slate-100 flex items-center justify-center p-12">
            {/* Minimalist Dashboard Graphic */}
            <div className="w-full space-y-4">
              <div className="h-4 bg-emerald-200 rounded-full w-3/4"></div>
              <div className="h-4 bg-slate-200 rounded-full w-full"></div>
              <div className="h-4 bg-slate-200 rounded-full w-5/6"></div>
              <div className="flex gap-4 mt-8">
                 <div className="w-12 h-12 bg-slate-900 rounded-lg"></div>
                 <div className="w-12 h-12 bg-emerald-600 rounded-lg"></div>
                 <div className="w-12 h-12 bg-slate-200 rounded-lg"></div>
              </div>
            </div>
          </div>
          {/* Badge */}
          <div className="absolute -bottom-6 -right-6 bg-white p-6 shadow-2xl rounded-2xl border border-slate-50">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Status</p>
            <p className="text-sm font-black text-emerald-600 flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-600 rounded-full animate-pulse"></span>
              Open for Global Remote Roles
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;