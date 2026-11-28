/* ============================================================
   INLINE SVG ICONS — one per category, used as product art
   ============================================================ */

const ICONS = {
  football: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="60" cy="60" r="46" fill="#F4F1E8"/>
    <circle cx="60" cy="60" r="46" fill="none" stroke="#10192E" stroke-width="3"/>
    <polygon points="60,36 74,46 69,63 51,63 46,46" fill="#10192E"/>
    <path d="M60 36 L60 18 M74 46 L92 40 M69 63 L82 78 M51 63 L38 78 M46 46 L28 40" stroke="#10192E" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M60 18 L52 26 M60 18 L68 26 M92 40 L84 44 M92 40 L88 30 M82 78 L74 74 M82 78 L78 88 M38 78 L46 74 M38 78 L42 88 M28 40 L36 44 M28 40 L32 30" stroke="#10192E" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  </svg>`,

  basketball: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="60" cy="60" r="46" fill="#FF5A1F"/>
    <circle cx="60" cy="60" r="46" fill="none" stroke="#10192E" stroke-width="3"/>
    <path d="M60 14 V106 M14 60 H106" stroke="#10192E" stroke-width="3"/>
    <path d="M22 28 Q60 60 22 92 M98 28 Q60 60 98 92" stroke="#10192E" stroke-width="3" fill="none"/>
  </svg>`,

  volleyball: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="60" cy="60" r="46" fill="#F4F1E8"/>
    <circle cx="60" cy="60" r="46" fill="none" stroke="#17C3B2" stroke-width="3"/>
    <path d="M60 14 Q84 40 60 60 Q36 80 60 106" stroke="#17C3B2" stroke-width="3" fill="none"/>
    <path d="M18 42 Q46 54 60 60 Q74 66 102 78" stroke="#17C3B2" stroke-width="3" fill="none"/>
    <path d="M18 78 Q46 66 60 60 Q74 54 102 42" stroke="#FFD23F" stroke-width="3" fill="none"/>
  </svg>`,

  cricket: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="52" y="14" width="16" height="58" rx="4" fill="#D9A15C"/>
    <rect x="55" y="18" width="10" height="46" rx="3" fill="#B97F3C"/>
    <rect x="50" y="70" width="20" height="12" rx="2" fill="#3A2317"/>
    <rect x="53" y="82" width="14" height="26" rx="6" fill="#3A2317"/>
    <circle cx="92" cy="94" r="14" fill="#C0392B"/>
    <path d="M84 94 Q92 88 100 94 M84 94 Q92 100 100 94" stroke="#F4F1E8" stroke-width="1.5" fill="none"/>
  </svg>`,

  gym: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="12" y="52" width="16" height="16" rx="3" fill="#17C3B2"/>
    <rect x="92" y="52" width="16" height="16" rx="3" fill="#17C3B2"/>
    <rect x="28" y="46" width="10" height="28" rx="2" fill="#10192E"/>
    <rect x="82" y="46" width="10" height="28" rx="2" fill="#10192E"/>
    <rect x="38" y="56" width="44" height="8" rx="4" fill="#FFD23F"/>
  </svg>`,

  shoes: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 78 Q18 60 34 56 Q42 54 48 46 Q54 38 64 40 Q78 43 84 54 Q100 58 104 70 Q106 78 100 82 L22 82 Q16 82 18 78 Z" fill="#FF5A1F"/>
    <path d="M18 78 Q18 60 34 56 Q42 54 48 46 Q54 38 64 40 Q78 43 84 54" fill="none" stroke="#10192E" stroke-width="2.5"/>
    <rect x="20" y="82" width="86" height="10" rx="5" fill="#10192E"/>
    <path d="M50 48 L58 56 M58 46 L66 54 M66 45 L74 53" stroke="#F4F1E8" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`,
};

function getIcon(category) {
  return ICONS[category] || ICONS.football;
}
