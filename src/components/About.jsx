import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-start">
        <div className="space-y-6">
          <h2 className="text-3xl font-black text-slate-900 flex items-center gap-4">
            <span className="w-8 h-1 bg-emerald-600"></span>
            About Me
          </h2>
          <p className="text-slate-600 leading-relaxed">
            I am a proactive professional with a unique blend of **Scientific Precision** and **Technical Leadership**. 
            With a background in Botany (B.Sc.) and a track record of top-tier academic performance (SSC GPA 5.00), 
            I bring an analytical approach to project management[cite: 37, 46].
          </p>
          <p className="text-slate-600 leading-relaxed">
            My experience at **SEBPO** and **Excelerate** has trained me to handle high-paced, remote environments 
            while maintaining a **95% efficiency rating**[cite: 13, 132]. I focus on smooth coordination and 
            high-quality project outcomes[cite: 78].
          </p>
          
          {/* Quick Info Grid */}
          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="p-4 bg-slate-50 rounded-2xl">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Leadership</p>
              <p className="font-bold text-slate-900">Rover Scout Trained</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Education</p>
              <p className="font-bold text-slate-900">B.Sc. in Botany</p>
            </div>
          </div>
        </div>

        {/* Education Timeline */}
        <div className="bg-slate-900 text-white p-10 rounded-3xl shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-600/10 rounded-full -mr-16 -mt-16"></div>
          <h3 className="text-xl font-black mb-8 border-b border-white/10 pb-4">Education Timeline</h3>
          <div className="space-y-8">
            <div className="relative pl-6 border-l border-white/20">
              <div className="absolute w-3 h-3 bg-emerald-500 rounded-full -left-[6.5px] top-1"></div>
              <p className="text-xs font-bold text-emerald-400 uppercase mb-1">2019 - 2023</p>
              <p className="font-bold">B.Sc. in Botany</p>
              <p className="text-sm text-white/60">Chittagong College (CGPA 2.86)</p>
            </div>
            <div className="relative pl-6 border-l border-white/20">
              <div className="absolute w-3 h-3 bg-white/20 rounded-full -left-[6.5px] top-1"></div>
              <p className="text-xs font-bold text-white/40 uppercase mb-1">2016 - 2019</p>
              <p className="font-bold">HSC Science</p>
              <p className="text-sm text-white/60">GPA 4.08</p>
            </div>
            <div className="relative pl-6 border-l border-white/20">
              <div className="absolute w-3 h-3 bg-white/20 rounded-full -left-[6.5px] top-1"></div>
              <p className="text-xs font-bold text-white/40 uppercase mb-1">2014 - 2016</p>
              <p className="font-bold">SSC Science</p>
              <p className="text-sm text-white/60">GPA 5.00</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;