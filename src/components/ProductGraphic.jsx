import React from "react";

/**
 * ProductGraphic renders custom, high-resolution vector illustrations
 * representing authentic brass, steel, enamel, and embroidered manufacturing pieces.
 */
export const ProductGraphic = ({ type, className = "w-full h-48" }) => {
  switch (type) {
    case "school-badge":
      return (
        <div className={`relative flex items-center justify-center bg-gradient-to-b from-neutral-900 via-neutral-950 to-stone-950 p-4 overflow-hidden rounded-t-xl group ${className}`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(217,119,6,0.15),transparent_70%)]" />
          <svg viewBox="0 0 200 160" className="w-40 h-32 relative z-10 drop-shadow-[0_12px_20px_rgba(0,0,0,0.6)] transition-transform duration-500 group-hover:scale-105" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="sbGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFBEB" />
                <stop offset="30%" stopColor="#F59E0B" />
                <stop offset="70%" stopColor="#B45309" />
                <stop offset="100%" stopColor="#78350F" />
              </linearGradient>
              <linearGradient id="sbEnamel" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#1E3A8A" />
                <stop offset="100%" stopColor="#0F172A" />
              </linearGradient>
            </defs>
            {/* Outer Starburst / Crest rays */}
            <circle cx="100" cy="80" r="62" stroke="url(#sbGold)" strokeWidth="3" strokeDasharray="4 2" />
            {/* Shield Outline */}
            <path d="M100 28 L142 42 V86 C142 114 100 134 100 134 C100 134 58 114 58 86 V42 L100 28 Z" fill="url(#sbEnamel)" stroke="url(#sbGold)" strokeWidth="4" />
            {/* Inner Gold Border */}
            <path d="M100 36 L134 48 V84 C134 106 100 122 100 122 C100 122 66 106 66 84 V48 L100 36 Z" stroke="url(#sbGold)" strokeWidth="1.5" fill="none" />
            {/* Emblem torch / book / crest symbol */}
            <path d="M100 52 L106 64 L118 64 L108 72 L112 84 L100 76 L88 84 L92 72 L82 64 L94 64 Z" fill="url(#sbGold)" />
            {/* Ribbon banner at bottom */}
            <path d="M48 116 L68 110 L100 118 L132 110 L152 116 L144 128 L100 124 L56 128 Z" fill="url(#sbGold)" stroke="#78350F" strokeWidth="1" />
            <text x="100" y="122" textAnchor="middle" fill="#1C1917" fontSize="7" fontWeight="bold" letterSpacing="1">EXCELLENCE</text>
          </svg>
        </div>
      );

    case "name-plate":
      return (
        <div className={`relative flex items-center justify-center bg-gradient-to-b from-neutral-900 via-neutral-950 to-stone-950 p-4 overflow-hidden rounded-t-xl group ${className}`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.12),transparent_70%)]" />
          <svg viewBox="0 0 240 140" className="w-52 h-32 relative z-10 drop-shadow-[0_12px_24px_rgba(0,0,0,0.7)] transition-transform duration-500 group-hover:scale-105" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="npPlate" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FEF08A" />
                <stop offset="25%" stopColor="#F59E0B" />
                <stop offset="60%" stopColor="#D97706" />
                <stop offset="100%" stopColor="#92400E" />
              </linearGradient>
              <linearGradient id="npWood" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#291408" />
                <stop offset="50%" stopColor="#451A03" />
                <stop offset="100%" stopColor="#291408" />
              </linearGradient>
            </defs>
            {/* Wooden Base Plaque */}
            <rect x="20" y="24" width="200" height="92" rx="6" fill="url(#npWood)" stroke="#78350F" strokeWidth="2" />
            {/* Engraved Brass Plate Mounted on Wood */}
            <rect x="32" y="34" width="176" height="72" rx="3" fill="url(#npPlate)" stroke="#FFFBEB" strokeWidth="1" />
            {/* Inner Etched Border */}
            <rect x="36" y="38" width="168" height="64" rx="2" fill="none" stroke="#78350F" strokeWidth="1" strokeDasharray="3 1" />
            {/* Screw / Rivet Mounts in 4 Corners */}
            <circle cx="40" cy="42" r="2.5" fill="#451A03" stroke="#FEF08A" strokeWidth="0.8" />
            <circle cx="200" cy="42" r="2.5" fill="#451A03" stroke="#FEF08A" strokeWidth="0.8" />
            <circle cx="40" cy="98" r="2.5" fill="#451A03" stroke="#FEF08A" strokeWidth="0.8" />
            <circle cx="200" cy="98" r="2.5" fill="#451A03" stroke="#FEF08A" strokeWidth="0.8" />
            {/* Deep Engraved Typography */}
            <text x="120" y="64" textAnchor="middle" fill="#1C1917" fontSize="11" fontWeight="bold" fontFamily="serif" letterSpacing="1.5">DR. A. MUKHERJEE</text>
            <text x="120" y="78" textAnchor="middle" fill="#451A03" fontSize="6.5" fontWeight="600" letterSpacing="2">MANAGING DIRECTOR</text>
            <path d="M70 84 L170 84" stroke="#78350F" strokeWidth="0.8" />
            <text x="120" y="93" textAnchor="middle" fill="#78350F" fontSize="5" letterSpacing="1">MODERN INSTITUTION</text>
          </svg>
        </div>
      );

    case "badge-letter":
      return (
        <div className={`relative flex items-center justify-center bg-gradient-to-b from-neutral-900 via-neutral-950 to-stone-950 p-4 overflow-hidden rounded-t-xl group ${className}`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(234,179,8,0.15),transparent_70%)]" />
          <svg viewBox="0 0 200 150" className="w-48 h-32 relative z-10 drop-shadow-[0_12px_24px_rgba(0,0,0,0.65)] transition-transform duration-500 group-hover:scale-105" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="blGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FEF08A" />
                <stop offset="40%" stopColor="#F59E0B" />
                <stop offset="80%" stopColor="#B45309" />
                <stop offset="100%" stopColor="#78350F" />
              </linearGradient>
            </defs>
            {/* 3D Insignia Letters "M", "B", "S", "U" */}
            <g transform="translate(25, 30)">
              {/* Letter M */}
              <path d="M15 75 L15 15 L28 15 L40 50 L52 15 L65 15 L65 75 L52 75 L52 38 L43 65 L37 65 L28 38 L28 75 Z" fill="url(#blGold)" stroke="#451A03" strokeWidth="1.5" />
              {/* Letter B */}
              <path d="M80 15 L108 15 C118 15 125 21 125 30 C125 36 120 41 113 43 C122 45 128 51 128 60 C128 70 120 75 108 75 L80 75 Z M93 28 L93 40 L106 40 C110 40 113 37 113 34 C113 31 110 28 106 28 Z M93 50 L93 62 L107 62 C111 62 115 59 115 56 C115 53 111 50 107 50 Z" fill="url(#blGold)" stroke="#451A03" strokeWidth="1.5" />
            </g>
            {/* Metallic Shine Pins below */}
            <circle cx="50" cy="120" r="3" fill="#D97706" />
            <circle cx="150" cy="120" r="3" fill="#D97706" />
            <line x1="30" y1="120" x2="170" y2="120" stroke="#78350F" strokeWidth="1" strokeDasharray="3 3" />
            <text x="100" y="132" textAnchor="middle" fill="#F59E0B" fontSize="6.5" fontWeight="bold" letterSpacing="1.5">PRECISION UNIFORM INSIGNIA</text>
          </svg>
        </div>
      );

    case "wall-letter":
      return (
        <div className={`relative flex items-center justify-center bg-gradient-to-b from-neutral-900 via-neutral-950 to-stone-950 p-4 overflow-hidden rounded-t-xl group ${className}`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.12),transparent_70%)]" />
          <svg viewBox="0 0 220 140" className="w-48 h-32 relative z-10 drop-shadow-[0_14px_24px_rgba(0,0,0,0.7)] transition-transform duration-500 group-hover:scale-105" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="wlBrass" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFBEB" />
                <stop offset="35%" stopColor="#FBBF24" />
                <stop offset="70%" stopColor="#D97706" />
                <stop offset="100%" stopColor="#78350F" />
              </linearGradient>
            </defs>
            {/* Concrete/Granite Wall texture background */}
            <rect x="20" y="20" width="180" height="100" rx="4" fill="#1C1917" stroke="#44403C" strokeWidth="1" />
            {/* 3D Wall Letters "MODERN" with Stand-off Shadows */}
            <text x="110" y="74" textAnchor="middle" fill="#000000" opacity="0.6" fontSize="24" fontWeight="900" fontFamily="sans-serif" letterSpacing="5" dx="3" dy="4">MODERN</text>
            <text x="110" y="74" textAnchor="middle" fill="url(#wlBrass)" stroke="#78350F" strokeWidth="1" fontSize="24" fontWeight="900" fontFamily="sans-serif" letterSpacing="5">MODERN</text>
            <text x="110" y="96" textAnchor="middle" fill="#F59E0B" fontSize="7.5" fontWeight="600" letterSpacing="3">ARCHITECTURAL 3D METAL</text>
            {/* Stud mounts */}
            <circle cx="35" cy="70" r="2" fill="#D97706" />
            <circle cx="185" cy="70" r="2" fill="#D97706" />
          </svg>
        </div>
      );

    case "key-plate":
      return (
        <div className={`relative flex items-center justify-center bg-gradient-to-b from-neutral-900 via-neutral-950 to-stone-950 p-4 overflow-hidden rounded-t-xl group ${className}`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(217,119,6,0.15),transparent_70%)]" />
          <svg viewBox="0 0 200 150" className="w-44 h-32 relative z-10 drop-shadow-[0_12px_24px_rgba(0,0,0,0.65)] transition-transform duration-500 group-hover:scale-105" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="kpBrass" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FEF08A" />
                <stop offset="35%" stopColor="#F59E0B" />
                <stop offset="75%" stopColor="#B45309" />
                <stop offset="100%" stopColor="#78350F" />
              </linearGradient>
            </defs>
            {/* Oval Brass Tag */}
            <ellipse cx="100" cy="75" rx="72" ry="46" fill="url(#kpBrass)" stroke="#451A03" strokeWidth="2.5" />
            <ellipse cx="100" cy="75" rx="64" ry="38" fill="none" stroke="#78350F" strokeWidth="1" strokeDasharray="3 1.5" />
            {/* Key Ring Hole at top */}
            <circle cx="45" cy="75" r="7" fill="#0C0A09" stroke="#78350F" strokeWidth="2" />
            {/* Metallic Ring */}
            <circle cx="36" cy="75" r="16" fill="none" stroke="url(#kpBrass)" strokeWidth="3" />
            {/* Engraved Details */}
            <text x="115" y="68" textAnchor="middle" fill="#1C1917" fontSize="7" fontWeight="bold" letterSpacing="1">GRAND HOTEL</text>
            <text x="115" y="90" textAnchor="middle" fill="#1C1917" fontSize="18" fontWeight="900" letterSpacing="2">304</text>
            <text x="115" y="102" textAnchor="middle" fill="#451A03" fontSize="5" letterSpacing="0.5">ROOM KEY</text>
          </svg>
        </div>
      );

    case "cloth-badge":
      return (
        <div className={`relative flex items-center justify-center bg-gradient-to-b from-neutral-900 via-neutral-950 to-stone-950 p-4 overflow-hidden rounded-t-xl group ${className}`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.15),transparent_70%)]" />
          <svg viewBox="0 0 200 160" className="w-40 h-32 relative z-10 drop-shadow-[0_12px_20px_rgba(0,0,0,0.65)] transition-transform duration-500 group-hover:scale-105" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="cbZari" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FDE047" />
                <stop offset="50%" stopColor="#EAB308" />
                <stop offset="100%" stopColor="#CA8A04" />
              </linearGradient>
            </defs>
            {/* Felt Patch / Shield */}
            <path d="M100 24 L146 38 V88 C146 118 100 138 100 138 C100 138 54 118 54 88 V38 L100 24 Z" fill="#091E3A" stroke="url(#cbZari)" strokeWidth="5" strokeLinecap="round" strokeDasharray="3 1.5" />
            {/* Embroidered Inner Thread Line */}
            <path d="M100 34 L136 46 V84 C136 108 100 126 100 126 C100 126 64 108 64 84 V46 L100 34 Z" stroke="#DC2626" strokeWidth="2.5" fill="none" strokeDasharray="2 1" />
            {/* Embroidered Lion / Crest Monogram */}
            <circle cx="100" cy="74" r="18" fill="#B91C1C" stroke="url(#cbZari)" strokeWidth="1.5" />
            <path d="M93 74 L100 64 L107 74 L104 84 L96 84 Z" fill="url(#cbZari)" />
            <text x="100" y="104" textAnchor="middle" fill="url(#cbZari)" fontSize="6.5" fontWeight="bold" letterSpacing="1">ACADEMY</text>
            <text x="100" y="118" textAnchor="middle" fill="#FFFFFF" fontSize="5" letterSpacing="0.8">ESTD. 1984</text>
          </svg>
        </div>
      );

    case "token":
      return (
        <div className={`relative flex items-center justify-center bg-gradient-to-b from-neutral-900 via-neutral-950 to-stone-950 p-4 overflow-hidden rounded-t-xl group ${className}`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(217,119,6,0.18),transparent_70%)]" />
          <svg viewBox="0 0 200 150" className="w-40 h-32 relative z-10 drop-shadow-[0_12px_24px_rgba(0,0,0,0.7)] transition-transform duration-500 group-hover:scale-105" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="tkCoin" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFBEB" />
                <stop offset="30%" stopColor="#F59E0B" />
                <stop offset="70%" stopColor="#B45309" />
                <stop offset="100%" stopColor="#78350F" />
              </linearGradient>
            </defs>
            {/* Stamped Brass Coin */}
            <circle cx="100" cy="75" r="50" fill="url(#tkCoin)" stroke="#451A03" strokeWidth="3" />
            {/* Reeded Edge Marks */}
            <circle cx="100" cy="75" r="44" fill="none" stroke="#78350F" strokeWidth="1.5" strokeDasharray="3 1" />
            <circle cx="100" cy="75" r="34" fill="none" stroke="#FFFBEB" strokeWidth="0.8" opacity="0.6" />
            {/* Token Content */}
            <text x="100" y="58" textAnchor="middle" fill="#1C1917" fontSize="6.5" fontWeight="bold" letterSpacing="1.2">CANTEEN & CLUB</text>
            <text x="100" y="84" textAnchor="middle" fill="#1C1917" fontSize="22" fontWeight="900">50</text>
            <text x="100" y="98" textAnchor="middle" fill="#451A03" fontSize="6" fontWeight="bold" letterSpacing="1">TOKEN</text>
          </svg>
        </div>
      );

    case "memento":
      return (
        <div className={`relative flex items-center justify-center bg-gradient-to-b from-neutral-900 via-neutral-950 to-stone-950 p-4 overflow-hidden rounded-t-xl group ${className}`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.18),transparent_70%)]" />
          <svg viewBox="0 0 200 160" className="w-40 h-32 relative z-10 drop-shadow-[0_14px_24px_rgba(0,0,0,0.7)] transition-transform duration-500 group-hover:scale-105" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="memGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFBEB" />
                <stop offset="35%" stopColor="#F59E0B" />
                <stop offset="75%" stopColor="#B45309" />
                <stop offset="100%" stopColor="#78350F" />
              </linearGradient>
              <linearGradient id="memWood" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1E0D05" />
                <stop offset="50%" stopColor="#3B1706" />
                <stop offset="100%" stopColor="#1E0D05" />
              </linearGradient>
            </defs>
            {/* Wooden Base Pedestal */}
            <polygon points="50,140 150,140 142,126 58,126" fill="url(#memWood)" stroke="#78350F" strokeWidth="1.5" />
            {/* Plaque Upright Board */}
            <rect x="62" y="24" width="76" height="102" rx="4" fill="url(#memWood)" stroke="#78350F" strokeWidth="1.5" />
            {/* Brass Plate Mounted */}
            <rect x="68" y="32" width="64" height="86" rx="2" fill="url(#memGold)" stroke="#FFFBEB" strokeWidth="0.8" />
            {/* Etched Laurel / Star / Memento Details */}
            <circle cx="100" cy="50" r="10" fill="#78350F" opacity="0.15" />
            <polygon points="100,42 102.5,47 108,48 104,52 105,57.5 100,55 95,57.5 96,52 92,48 97.5,47" fill="#451A03" />
            <text x="100" y="68" textAnchor="middle" fill="#1C1917" fontSize="5.5" fontWeight="bold">AWARD OF HONOR</text>
            <line x1="78" y1="72" x2="122" y2="72" stroke="#451A03" strokeWidth="0.6" />
            <text x="100" y="80" textAnchor="middle" fill="#451A03" fontSize="4.2">FOR OUTSTANDING</text>
            <text x="100" y="88" textAnchor="middle" fill="#451A03" fontSize="4.2">CONTRIBUTION</text>
            <text x="100" y="102" textAnchor="middle" fill="#1C1917" fontSize="5" fontWeight="bold">ANNUAL MEET 2026</text>
          </svg>
        </div>
      );

    case "brass-arts":
    default:
      return (
        <div className={`relative flex items-center justify-center bg-gradient-to-b from-neutral-900 via-neutral-950 to-stone-950 p-4 overflow-hidden rounded-t-xl group ${className}`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(234,179,8,0.18),transparent_70%)]" />
          <svg viewBox="0 0 200 160" className="w-40 h-32 relative z-10 drop-shadow-[0_14px_24px_rgba(0,0,0,0.7)] transition-transform duration-500 group-hover:scale-105" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="baArt" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFBEB" />
                <stop offset="25%" stopColor="#FDE047" />
                <stop offset="60%" stopColor="#D97706" />
                <stop offset="100%" stopColor="#78350F" />
              </linearGradient>
            </defs>
            {/* Intricate Mandala / Floral Brass Plate */}
            <circle cx="100" cy="80" r="54" fill="url(#baArt)" stroke="#451A03" strokeWidth="2.5" />
            <circle cx="100" cy="80" r="47" fill="none" stroke="#78350F" strokeWidth="1" strokeDasharray="3 1.5" />
            <circle cx="100" cy="80" r="38" fill="none" stroke="#FFFBEB" strokeWidth="1" opacity="0.7" />
            <circle cx="100" cy="80" r="28" fill="none" stroke="#78350F" strokeWidth="1.2" />
            {/* Geometric Mandala Petals */}
            <g transform="translate(100, 80)">
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                <path
                  key={angle}
                  d="M0 -34 C6 -24 6 -12 0 0 C-6 -12 -6 -24 0 -34 Z"
                  fill="#78350F"
                  opacity="0.7"
                  transform={`rotate(${angle})`}
                />
              ))}
              <circle cx="0" cy="0" r="10" fill="#451A03" stroke="#FFFBEB" strokeWidth="1" />
              <circle cx="0" cy="0" r="4" fill="#FDE047" />
            </g>
            <text x="100" y="146" textAnchor="middle" fill="#F59E0B" fontSize="6" fontWeight="bold" letterSpacing="1.5">HAND-ENGRAVED BRASS ART</text>
          </svg>
        </div>
      );
  }
};

export default ProductGraphic;
