import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { MemberProfile } from '../data/tenjikuData';
import { ArchiveImage } from './ArchiveImage';

interface DossierDrawerProps {
  member: MemberProfile | null;
  allMembers: MemberProfile[];
  onClose: () => void;
  onSelectMember: (member: MemberProfile) => void;
}

export function DossierDrawer({
  member,
  allMembers,
  onClose,
  onSelectMember,
}: DossierDrawerProps) {
  useEffect(() => {
    if (!member) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        const idx = allMembers.findIndex((m) => m.id === member.id);
        const next = allMembers[(idx + 1) % allMembers.length];
        if (next) onSelectMember(next);
      } else if (event.key === 'ArrowLeft') {
        const idx = allMembers.findIndex((m) => m.id === member.id);
        const prev = allMembers[(idx - 1 + allMembers.length) % allMembers.length];
        if (prev) onSelectMember(prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [member, allMembers, onClose, onSelectMember]);

  if (!member) return null;

  const currentIndex = allMembers.findIndex((m) => m.id === member.id);
  const prevMember = allMembers[(currentIndex - 1 + allMembers.length) % allMembers.length];
  const nextMember = allMembers[(currentIndex + 1) % allMembers.length];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-title"
    >
      <button
        type="button"
        aria-label="Close dossier"
        onClick={onClose}
        className="fixed inset-0 bg-[#050507]/75 backdrop-blur-sm animate-backdrop-in"
      />

      <aside className="relative z-10 flex h-full w-full max-w-xl flex-col border-l hairline bg-[#0E0E11] text-[#F2EDE6] shadow-2xl animate-panel-in">
        <div className="flex items-center justify-between gap-4 border-b hairline px-6 py-4">
          <div className="flex items-center gap-2 text-xs text-[#A69F96]">
            <span className="font-mono tabular-nums text-[#F2EDE6]">{member.archiveNo}</span>
            <span aria-hidden="true">·</span>
            <span>{member.groupLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{member.kanji}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dossier"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-[#A69F96] hover:bg-[#17171C] hover:text-[#F2EDE6] transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-7">
          {member.image ? (
            <div className="mb-7 overflow-hidden rounded-sm border hairline bg-[#121216]">
              <ArchiveImage
                src={member.image}
                alt={member.imageAlt || member.name}
                fallbackTitle={member.name}
                fallbackSub={member.role}
                className="aspect-square max-h-[420px] w-full object-cover object-top"
              />
              <div className="border-t hairline bg-[#0B0B0D] px-4 py-2 text-[11px] text-[#A69F96]">
                {member.imageCredit || 'Credits: Tokyo Revengers Anime · © Ken Wakui / Kodansha & LIDENFILMS'}
              </div>
            </div>
          ) : (
            <div className="mb-7 border-y hairline py-8 text-center bg-[#121216]">
              <div className="font-display text-4xl tracking-widest text-[#F2EDE6]/85">
                {member.kanji}
              </div>
              <div className="mt-2 text-xs text-[#A69F96]">
                {member.role} · {member.generation}
              </div>
            </div>
          )}

          <div className="text-xs text-[#A69F96]">
            <span>{member.role}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>{member.epithet}</span>
          </div>

          <h2
            id="dossier-title"
            className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#F2EDE6]"
          >
            {member.name}
          </h2>

          <p className="mt-4 text-[15px] leading-relaxed text-[#D7D0C7]">{member.summary}</p>

          <dl className="mt-7 grid grid-cols-2 gap-x-6 border-y hairline">
            {[
              { label: 'Generation', value: member.generation },
              { label: 'Birth Year', value: member.birthYear },
              { label: 'Height', value: member.heightCm },
              { label: 'Weight', value: member.weightKg },
            ].map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-1 border-b hairline py-3.5 last:border-b-0 [&:nth-last-child(2)]:border-b-0"
              >
                <dt className="text-xs text-[#A69F96]">{item.label}</dt>
                <dd className="font-mono text-sm font-medium text-[#F2EDE6] tabular-nums">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 flex flex-col gap-1 text-sm">
            <span className="text-xs text-[#A69F96]">Prior Affiliation</span>
            <span className="text-[#F2EDE6]">{member.formerAffiliation}</span>
          </div>

          <div className="mt-8 space-y-4">
            <h3 className="font-display text-2xl font-semibold text-[#F2EDE6]">Archival Profile</h3>
            {member.biography.map((paragraph, index) => (
              <p key={index} className="text-sm leading-7 text-[#C8C0B6]">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t hairline">
            <h3 className="font-display text-2xl font-semibold text-[#F2EDE6]">Fighting Profile</h3>
            <p className="mt-3 text-sm leading-7 text-[#C8C0B6]">{member.combatProfile}</p>
          </div>

          <figure className="mt-8 border-y hairline py-6">
            <blockquote className="font-display text-2xl italic leading-snug text-[#F2EDE6]">
              “{member.notableQuote}”
            </blockquote>
            <figcaption className="mt-3 text-xs text-[#A69F96]">{member.quoteContext}</figcaption>
          </figure>

          <div className="mt-8">
            <h3 className="text-xs font-medium text-[#A69F96]">Recorded Connections</h3>
            <ul className="mt-3 divide-y divide-[#F2EDE6]/10 border-t hairline">
              {member.connections.map((conn) => {
                const target = conn.memberId
                  ? allMembers.find((m) => m.id === conn.memberId)
                  : undefined;

                return (
                  <li key={conn.label} className="py-3 flex items-center justify-between gap-4">
                    <span className="text-sm text-[#D7D0C7]">{conn.label}</span>
                    {target ? (
                      <button
                        type="button"
                        onClick={() => onSelectMember(target)}
                        className="whitespace-nowrap shrink-0 text-xs font-medium text-[#D95B62] hover:text-[#F2EDE6] transition-colors"
                      >
                        Open profile →
                      </button>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t hairline bg-[#0B0B0D] px-6 py-4">
          <button
            type="button"
            onClick={() => onSelectMember(prevMember)}
            className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap shrink-0 text-xs font-medium text-[#A69F96] hover:text-[#F2EDE6] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Previous</span>
          </button>

          <span className="font-mono text-xs text-[#A69F96] tabular-nums">
            {String(currentIndex + 1).padStart(2, '0')} / {String(allMembers.length).padStart(2, '0')}
          </span>

          <button
            type="button"
            onClick={() => onSelectMember(nextMember)}
            className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap shrink-0 text-xs font-medium text-[#F2EDE6] hover:text-[#D95B62] transition-colors"
          >
            <span>Next</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </aside>
    </div>
  );
}
