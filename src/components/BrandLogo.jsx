import React from "react";

export const BrandLogo = ({ className = "h-11 w-11", showText = true, textClassName = "text-xl font-bold" }) => {
  return (
    <div className="flex items-center gap-3 select-none group">
      {/* Metallic Shield/Crest Badge Icon */}
      <div className={`relative flex items-center justify-center ${className} rounded-lg bg-gradient-to-br from-amber-400 via-amber-600 to-yellow-800 p-0.5 shadow-lg shadow-amber-950/30 group-hover:scale-105 transition-transform duration-300`}>
        <div className="w-full h-full bg-neutral-950 rounded-[7px] flex items-center justify-center relative overflow-hidden">
          {/* Inner subtle glow and engraved monogram */}
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 via-transparent to-amber-900/40" />
          <svg
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-7 h-7 relative z-10"
          >
            {/* Outer Octagon / Shield border */}
            <path
              d="M18 3L30 8V18C30 25.5 24.8 32 18 34C11.2 32 6 25.5 6 18V8L18 3Z"
              stroke="url(#goldGradLogo)"
              strokeWidth="2"
              fill="url(#darkMetallicLogo)"
            />
            {/* Inner Star / Emblem */}
            <path
              d="M18 8L20.8 14.2L27.5 14.8L22.4 19.3L23.9 25.8L18 22.3L12.1 25.8L13.6 19.3L8.5 14.8L15.2 14.2L18 8Z"
              fill="url(#goldGradLogo)"
            />
            {/* Letter 'M' & 'B' in Center */}
            <circle cx="18" cy="18" r="4.5" fill="#171717" stroke="url(#goldGradLogo)" strokeWidth="1" />
            <text
              x="18"
              y="20.5"
              textAnchor="middle"
              fontSize="6"
              fontWeight="900"
              fill="url(#goldGradLogo)"
              fontFamily="serif"
            >
              M
            </text>
            <defs>
              <linearGradient id="goldGradLogo" x1="6" y1="3" x2="30" y2="34" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FDE047" />
                <stop offset="0.3" stopColor="#F59E0B" />
                <stop offset="0.7" stopColor="#D97706" />
                <stop offset="1" stopColor="#B45309" />
              </linearGradient>
              <linearGradient id="darkMetallicLogo" x1="6" y1="3" x2="30" y2="34" gradientUnits="userSpaceOnUse">
                <stop stopColor="#262626" />
                <stop offset="1" stopColor="#0F0F0F" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {showText && (
        <div className="flex flex-col leading-tight overflow-hidden">
          <span className={`font-serif tracking-wider text-neutral-100 uppercase text-sm xs:text-base sm:text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-amber-400 to-amber-100 truncate ${textClassName}`}>
            MODERN BADGE
          </span>
          <span className="text-[8px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.25em] font-semibold text-amber-500 uppercase truncate">
            SILPA UDYOG • KOLKATA
          </span>
        </div>
      )}
    </div>
  );
};

export default BrandLogo;
