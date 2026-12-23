import React from 'react';

interface PushPinProps {
  type?: 'red-pin' | 'brass-pin' | 'tape' | 'clip';
  className?: string;
}

export const PushPin: React.FC<PushPinProps> = ({ type = 'red-pin', className = '' }) => {
  if (type === 'tape') {
    return (
      <div
        className={`absolute -top-3.5 left-1/2 -translate-x-1/2 w-28 h-6 masking-tape transform -rotate-1 z-20 pointer-events-none ${className}`}
      />
    );
  }

  if (type === 'clip') {
    return (
      <div className={`absolute -top-4 left-8 z-20 pointer-events-none ${className}`}>
        <svg width="24" height="42" viewBox="0 0 24 42" fill="none" className="filter drop-shadow-md">
          {/* Paperclip */}
          <path
            d="M6 14V30C6 34.4 9.6 38 14 38C18.4 38 22 34.4 22 30V8C22 4.7 19.3 2 16 2C12.7 2 10 4.7 10 8V28C10 29.7 11.3 31 13 31C14.7 31 16 29.7 16 28V12"
            stroke="#94a3b8"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M6 14V30C6 34.4 9.6 38 14 38C18.4 38 22 34.4 22 30V8C22 4.7 19.3 2 16 2C12.7 2 10 4.7 10 8V28C10 29.7 11.3 31 13 31C14.7 31 16 29.7 16 28V12"
            stroke="#e2e8f0"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  if (type === 'brass-pin') {
    return (
      <div className={`absolute -top-3 left-1/2 -translate-x-1/2 z-20 pointer-events-none shadow-pin ${className}`}>
        <div className="relative w-6 h-6 flex items-center justify-center">
          {/* Outer metallic rim */}
          <div className="w-5 h-5 rounded-full bg-gradient-to-br from-amber-200 via-amber-500 to-amber-700 shadow-md border border-amber-300 flex items-center justify-center">
            {/* Center head */}
            <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-tl from-amber-600 via-amber-300 to-yellow-100 shadow-inner" />
          </div>
          {/* Shiny reflection dot */}
          <div className="absolute top-1 left-1.5 w-1.5 h-1 rounded-full bg-white/70 filter blur-[0.3px]" />
        </div>
      </div>
    );
  }

  // Red Plastic Pushpin
  return (
    <div className={`absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 pointer-events-none shadow-pin ${className}`}>
      <div className="relative w-7 h-7 flex items-center justify-center">
        {/* Needle tip hint */}
        <div className="absolute top-4 w-1 h-2 bg-slate-400 rounded-b" />
        {/* Pushpin sphere head */}
        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-red-400 via-red-600 to-red-900 shadow-lg border border-red-400 flex items-center justify-center transform hover:scale-110 transition-transform">
          {/* Highlight */}
          <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-tr from-red-500 via-rose-300 to-white/90 shadow-inner" />
        </div>
        {/* Glass specular spot */}
        <div className="absolute top-1 left-2 w-1.5 h-1 rounded-full bg-white/80 filter blur-[0.2px]" />
      </div>
    </div>
  );
};
