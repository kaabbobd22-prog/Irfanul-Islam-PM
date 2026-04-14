import React, { useState } from 'react';

const DownloadCV = ({ className }) => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = () => {
    setIsDownloading(true);
    
    // Resume path from public folder
    const cvUrl = "/Irfanul_Islam_Project_Manager.pdf"; 
    
    const link = document.createElement("a");
    link.href = cvUrl;
    link.download = "Irfanul_Islam_Project_Manager.pdf"; // Browser download name
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Reset status after 2 seconds
    setTimeout(() => setIsDownloading(false), 2000);
  };

  return (
    <button 
      onClick={handleDownload}
      disabled={isDownloading}
      className={`${className} flex items-center gap-2 transition-all active:scale-95 disabled:opacity-70`}
    >
      {isDownloading ? (
        <>
          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
          Downloading...
        </>
      ) : (
        <>
          <span>Download CV</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
        </>
      )}
    </button>
  );
};

export default DownloadCV;