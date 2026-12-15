import type { VocabIconId } from '../game/vocabulary';

interface VocabIllustrationProps {
  iconId: VocabIconId;
  label: string;
}

export function VocabIllustration({ iconId, label }: VocabIllustrationProps) {
  return (
    <div
      className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-[#E5D5B8] bg-[#FFFBF2] p-2 shadow-inner"
      aria-label={`Ilustrasi ${label}`}
    >
      <svg viewBox="0 0 80 80" className="h-full w-full" role="img" aria-hidden="true">
        {renderIconPath(iconId)}
      </svg>
    </div>
  );
}

function renderIconPath(iconId: VocabIconId) {
  switch (iconId) {
    case 'pen':
      return (
        <g transform="rotate(-35 40 40)">
          <rect x="32" y="14" width="16" height="42" rx="4" fill="#0D9488" stroke="#134E4A" strokeWidth="2.5" />
          <rect x="32" y="14" width="16" height="10" rx="3" fill="#F59E0B" stroke="#134E4A" strokeWidth="2.5" />
          <polygon points="32,56 48,56 40,70" fill="#FDE68A" stroke="#134E4A" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="37,65 43,65 40,70" fill="#1E293B" />
        </g>
      );
    case 'house':
      return (
        <g>
          <polygon points="40,12 12,36 68,36" fill="#F43F5E" stroke="#881337" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="18" y="36" width="44" height="32" rx="3" fill="#FEF3C7" stroke="#92400E" strokeWidth="2.5" />
          <rect x="34" y="47" width="12" height="21" rx="2" fill="#D97706" stroke="#92400E" strokeWidth="2" />
          <rect x="22" y="43" width="9" height="9" rx="1.5" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.8" />
          <rect x="49" y="43" width="9" height="9" rx="1.5" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.8" />
        </g>
      );
    case 'lion':
      return (
        <g>
          <circle cx="40" cy="40" r="26" fill="#D97706" stroke="#78350F" strokeWidth="2.5" />
          <circle cx="24" cy="22" r="7" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
          <circle cx="56" cy="22" r="7" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
          <circle cx="40" cy="41" r="18" fill="#FDE68A" stroke="#92400E" strokeWidth="2" />
          <circle cx="33" cy="37" r="3" fill="#1E293B" />
          <circle cx="47" cy="37" r="3" fill="#1E293B" />
          <polygon points="36,44 44,44 40,49" fill="#92400E" />
          <path d="M34 52 Q40 56 46 52" fill="none" stroke="#92400E" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );
    case 'sun':
      return (
        <g>
          <circle cx="40" cy="40" r="17" fill="#FBBF24" stroke="#B45309" strokeWidth="2.5" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="40"
              y1="10"
              x2="40"
              y2="18"
              stroke="#F59E0B"
              strokeWidth="4"
              strokeLinecap="round"
              transform={`rotate(${deg} 40 40)`}
            />
          ))}
          <circle cx="34" cy="38" r="2.2" fill="#78350F" />
          <circle cx="46" cy="38" r="2.2" fill="#78350F" />
          <path d="M35 45 Q40 49 45 45" fill="none" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
        </g>
      );
    case 'fish':
      return (
        <g>
          <polygon points="56,40 72,26 72,54" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2.5" strokeLinejoin="round" />
          <ellipse cx="36" cy="40" rx="23" ry="15" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.5" />
          <circle cx="24" cy="36" r="3.5" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.5" />
          <circle cx="23" cy="36" r="1.8" fill="#0F172A" />
          <path d="M35 33 Q40 40 35 47" fill="none" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M43 34 Q47 40 43 46" fill="none" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );
    case 'desk':
      return (
        <g>
          <rect x="12" y="26" width="56" height="10" rx="3" fill="#D97706" stroke="#78350F" strokeWidth="2.5" />
          <rect x="17" y="36" width="8" height="30" rx="2" fill="#B45309" stroke="#78350F" strokeWidth="2.2" />
          <rect x="55" y="36" width="8" height="30" rx="2" fill="#B45309" stroke="#78350F" strokeWidth="2.2" />
          <rect x="25" y="36" width="30" height="14" rx="2" fill="#FDE68A" stroke="#78350F" strokeWidth="2" />
          <circle cx="40" cy="43" r="2.2" fill="#78350F" />
        </g>
      );
    case 'book':
      return (
        <g>
          <rect x="18" y="14" width="44" height="52" rx="5" fill="#0D9488" stroke="#134E4A" strokeWidth="2.5" />
          <rect x="18" y="14" width="10" height="52" rx="3" fill="#0F766E" stroke="#134E4A" strokeWidth="2.5" />
          <rect x="33" y="24" width="22" height="12" rx="2" fill="#FEF3C7" />
          <line x1="34" y1="44" x2="54" y2="44" stroke="#99F6E4" strokeWidth="3" strokeLinecap="round" />
          <line x1="34" y1="52" x2="48" y2="52" stroke="#99F6E4" strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case 'mosque':
      return (
        <g>
          <path d="M22 40 C22 22 58 22 58 40 Z" fill="#10B981" stroke="#065F46" strokeWidth="2.5" />
          <path d="M40 12 L40 22" stroke="#065F46" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="40" cy="11" r="3" fill="#F59E0B" />
          <rect x="18" y="40" width="44" height="26" rx="2" fill="#FEF3C7" stroke="#065F46" strokeWidth="2.5" />
          <path d="M33 66 L33 52 C33 46 47 46 47 52 L47 66 Z" fill="#0D9488" stroke="#065F46" strokeWidth="2" />
          <rect x="12" y="28" width="7" height="38" rx="2" fill="#FDE68A" stroke="#065F46" strokeWidth="2" />
          <polygon points="15.5,19 11,28 20,28" fill="#10B981" stroke="#065F46" strokeWidth="2" />
        </g>
      );
    case 'star':
      return (
        <g>
          <polygon
            points="40,10 48,29 69,31 53,45 58,66 40,55 22,66 27,45 11,31 32,29"
            fill="#FBBF24"
            stroke="#B45309"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="35" cy="38" r="2.3" fill="#78350F" />
          <circle cx="45" cy="38" r="2.3" fill="#78350F" />
          <path d="M36 45 Q40 48 44 45" fill="none" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
        </g>
      );
    case 'chair':
      return (
        <g>
          <rect x="24" y="14" width="32" height="26" rx="4" fill="#F59E0B" stroke="#78350F" strokeWidth="2.5" />
          <rect x="20" y="40" width="40" height="8" rx="3" fill="#D97706" stroke="#78350F" strokeWidth="2.5" />
          <rect x="24" y="48" width="7" height="20" rx="2" fill="#B45309" stroke="#78350F" strokeWidth="2" />
          <rect x="49" y="48" width="7" height="20" rx="2" fill="#B45309" stroke="#78350F" strokeWidth="2" />
        </g>
      );
    case 'school':
      return (
        <g>
          <polygon points="40,14 14,34 66,34" fill="#E11D48" stroke="#881337" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="16" y="34" width="48" height="34" rx="2" fill="#FFFBEB" stroke="#78350F" strokeWidth="2.5" />
          <circle cx="40" cy="26" r="5" fill="#FEF3C7" stroke="#881337" strokeWidth="2" />
          <rect x="33" y="47" width="14" height="21" rx="2" fill="#0D9488" stroke="#134E4A" strokeWidth="2" />
          <rect x="20" y="41" width="9" height="10" rx="1.5" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.8" />
          <rect x="51" y="41" width="9" height="10" rx="1.5" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.8" />
        </g>
      );
    case 'bag':
      return (
        <g>
          <path d="M30 22 C30 13 50 13 50 22" fill="none" stroke="#1E40AF" strokeWidth="4" strokeLinecap="round" />
          <rect x="20" y="22" width="40" height="44" rx="10" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="2.5" />
          <path d="M20 34 Q40 42 60 34" fill="none" stroke="#1E3A8A" strokeWidth="2.5" />
          <rect x="28" y="46" width="24" height="14" rx="4" fill="#93C5FD" stroke="#1E3A8A" strokeWidth="2" />
          <circle cx="40" cy="38" r="3" fill="#FBBF24" stroke="#92400E" strokeWidth="1.5" />
        </g>
      );
    case 'garden':
      return (
        <g>
          <rect x="12" y="54" width="56" height="12" rx="5" fill="#22C55E" stroke="#14532D" strokeWidth="2" />
          <line x1="40" y1="36" x2="40" y2="56" stroke="#15803D" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="32" cy="48" rx="6" ry="3.5" fill="#4ADE80" stroke="#15803D" strokeWidth="1.5" transform="rotate(-20 32 48)" />
          <circle cx="40" cy="22" r="6" fill="#F43F5E" />
          <circle cx="32" cy="28" r="6" fill="#FB7185" />
          <circle cx="48" cy="28" r="6" fill="#FB7185" />
          <circle cx="35" cy="35" r="6" fill="#F43F5E" />
          <circle cx="45" cy="35" r="6" fill="#F43F5E" />
          <circle cx="40" cy="29" r="5.5" fill="#FBBF24" />
        </g>
      );
    case 'ruler':
      return (
        <g transform="rotate(-25 40 40)">
          <rect x="10" y="30" width="60" height="20" rx="3" fill="#FBBF24" stroke="#92400E" strokeWidth="2.5" />
          {[18, 26, 34, 42, 50, 58, 64].map((x, idx) => (
            <line
              key={x}
              x1={x}
              y1="30"
              x2={x}
              y2={idx % 2 === 0 ? '40' : '36'}
              stroke="#78350F"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          ))}
        </g>
      );
    case 'plane':
      return (
        <g>
          <path
            d="M14 42 L34 38 L46 16 L54 16 L48 38 L66 36 L70 30 L74 30 L72 42 L74 52 L70 52 L66 46 L48 44 L54 64 L46 64 L34 44 L14 42 Z"
            fill="#0EA5E9"
            stroke="#0369A1"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="41" r="2.2" fill="#FFFFFF" />
          <circle cx="40" cy="41" r="2.2" fill="#FFFFFF" />
        </g>
      );
  }
}
