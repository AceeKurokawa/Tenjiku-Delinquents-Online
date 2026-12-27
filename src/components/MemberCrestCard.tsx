import type { MemberProfile } from '../data/tenjikuData';

interface MemberCrestCardProps {
  member: MemberProfile;
  onSelect: (member: MemberProfile) => void;
}

function CrestGraphic({ variant }: { variant?: MemberProfile['crestVariant'] }) {
  switch (variant) {
    case 'braid':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24 text-[#F2EDE6]/25" fill="none" aria-hidden="true">
          <circle cx="60" cy="60" r="46" stroke="currentColor" strokeWidth="1" />
          <path d="M60 18L76 60L60 102L44 60L60 18Z" stroke="#A61C24" strokeWidth="1.2" />
          <path d="M28 60H92" stroke="currentColor" strokeWidth="0.9" />
          <circle cx="60" cy="60" r="6" stroke="currentColor" strokeWidth="1" />
        </svg>
      );
    case 'twin-spear':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24 text-[#F2EDE6]/25" fill="none" aria-hidden="true">
          <circle cx="60" cy="60" r="46" stroke="currentColor" strokeWidth="1" />
          <path d="M44 24L76 96M76 24L44 96" stroke="#A61C24" strokeWidth="1.2" />
          <circle cx="60" cy="60" r="18" stroke="currentColor" strokeWidth="0.9" />
          <circle cx="60" cy="60" r="3" fill="#A61C24" />
        </svg>
      );
    case 'iron-gate':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24 text-[#F2EDE6]/25" fill="none" aria-hidden="true">
          <rect x="24" y="24" width="72" height="72" stroke="currentColor" strokeWidth="1" />
          <rect x="38" y="38" width="44" height="44" stroke="#A61C24" strokeWidth="1.2" />
          <path d="M60 14V106M14 60H106" stroke="currentColor" strokeWidth="0.9" />
        </svg>
      );
    case 'banner':
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24 text-[#F2EDE6]/25" fill="none" aria-hidden="true">
          <circle cx="60" cy="60" r="46" stroke="currentColor" strokeWidth="1" />
          <path d="M60 20L92 60L60 100L28 60L60 20Z" stroke="currentColor" strokeWidth="0.9" />
          <path d="M60 34L78 60L60 86L42 60L60 34Z" stroke="#A61C24" strokeWidth="1.2" />
        </svg>
      );
    case 'shield':
    default:
      return (
        <svg viewBox="0 0 120 120" className="h-24 w-24 text-[#F2EDE6]/25" fill="none" aria-hidden="true">
          <path
            d="M60 18L94 34V62C94 82 78 96 60 104C42 96 26 82 26 62V34L60 18Z"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M60 32L82 42V61C82 75 72 85 60 91C48 85 38 75 38 61V42L60 32Z"
            stroke="#A61C24"
            strokeWidth="1.2"
          />
          <path d="M60 18V104" stroke="currentColor" strokeWidth="0.8" />
        </svg>
      );
  }
}

export function MemberCrestCard({ member, onSelect }: MemberCrestCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(member)}
      className="group flex flex-col text-left border hairline bg-[#121216] transition-colors duration-200 hover:border-[#F2EDE6]/30 hover:bg-[#16161B] rounded-sm overflow-hidden h-full"
    >
      <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center border-b hairline bg-gradient-to-b from-[#171315] to-[#0E0E11] px-6">
        <span className="absolute top-4 left-4 font-mono text-xs text-[#A69F96] tabular-nums">
          {member.archiveNo}
        </span>
        <span className="absolute top-4 right-4 font-display text-sm tracking-widest text-[#F2EDE6]/65">
          {member.kanji}
        </span>
        <div className="transition-transform duration-200 group-hover:scale-105">
          <CrestGraphic variant={member.crestVariant} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs text-[#A69F96]">
          <span>{member.role}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{member.generation}</span>
        </div>

        <h3 className="mt-2 font-display text-2xl font-semibold text-[#F2EDE6] group-hover:text-white transition-colors">
          {member.name}
        </h3>

        <p className="mt-1 font-display italic text-base text-[#C4BCB2]">
          {member.epithet}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-[#A69F96] line-clamp-2 flex-1">
          {member.summary}
        </p>

        <div className="mt-5 pt-4 border-t hairline flex items-center justify-between text-xs font-medium text-[#F2EDE6]">
          <span>Read dossier</span>
          <span
            aria-hidden="true"
            className="text-[#A61C24] transition-transform duration-200 group-hover:translate-x-1"
          >
            →
          </span>
        </div>
      </div>
    </button>
  );
}
