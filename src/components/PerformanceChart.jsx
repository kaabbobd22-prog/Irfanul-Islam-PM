import React from 'react';

const PerformanceChart = () => {
  const stats = [
    { label: "Overall Performance", value: 95, color: "bg-emerald-500" },
    { label: "Peer Evaluation", value: 96, color: "bg-blue-500" },
    { label: "Manager Evaluation", value: 88, color: "bg-indigo-500" },
    { label: "Self Evaluation", value: 100, color: "bg-slate-800" },
  ];

  return (
    <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
      <h3 className="text-xl font-black mb-8 uppercase tracking-tight">Verified Performance Metrics</h3>
      <div className="space-y-6">
        {stats.map((stat, i) => (
          <div key={i}>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-bold text-slate-600">{stat.label}</span>
              <span className="text-sm font-black text-slate-900">{stat.value}%</span>
            </div>
            <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
              <div 
                className={`${stat.color} h-full rounded-full transition-all duration-1000`} 
                style={{ width: `${stat.value}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-8 text-[10px] text-slate-400 font-bold uppercase tracking-widest text-center">
        Source: Excelerate 360° Feedback Report (Jan 2026)
      </p>
    </div>
  );
};

export default PerformanceChart;