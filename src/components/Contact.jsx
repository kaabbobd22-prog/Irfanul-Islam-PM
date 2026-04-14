import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Left: Contact Info & References */}
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-black text-slate-900 mb-6 flex items-center gap-4">
                <span className="w-8 h-1 bg-emerald-600"></span>
                Get In Touch
              </h2>
              <p className="text-slate-600 mb-8">
                I am currently open to **Remote Project Management Associate** roles and international collaborations.
              </p>
              <div className="space-y-4 font-bold text-slate-900">
                <p className="flex items-center gap-3">
                  <span className="text-emerald-600">📧</span> itirfan076@gmail.com
                </p>
                <p className="flex items-center gap-3">
                  <span className="text-emerald-600">📍</span> Mohakhali, Dhaka, Bangladesh
                </p>
              </div>
            </div>

            {/* References Section */}
            <div>
              <h3 className="text-xl font-black text-slate-900 mb-6">Professional References</h3>
              <div className="grid gap-6">
                <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
                  <p className="font-black text-slate-900">Mr. Atikur Rahman</p>
                  <p className="text-xs font-bold text-emerald-600 uppercase mb-2">Lecturer in Botany, BCS</p>
                  <p className="text-sm text-slate-500">atiqurmd34@gmail.com</p>
                </div>
                <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
                  <p className="font-black text-slate-900">Mr. MD Fakhrul Alam</p>
                  <p className="text-xs font-bold text-emerald-600 uppercase mb-2">Managing Director, Cellmate</p>
                  <p className="text-sm text-slate-500">f.alam08@gmail.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Modern Contact Form */}
          <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100">
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase text-slate-400">Name</label>
                  <input type="text" className="w-full p-4 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-emerald-600 outline-none transition-all" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase text-slate-400">Email</label>
                  <input type="email" className="w-full p-4 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-emerald-600 outline-none transition-all" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase text-slate-400">Subject</label>
                <input type="text" className="w-full p-4 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-emerald-600 outline-none transition-all" placeholder="Project Inquiry" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase text-slate-400">Message</label>
                <textarea rows="4" className="w-full p-4 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-emerald-600 outline-none transition-all" placeholder="Your message here..."></textarea>
              </div>
              <button className="w-full bg-slate-900 text-white font-black py-4 rounded-xl hover:bg-emerald-600 transition-all transform hover:-translate-y-1">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;