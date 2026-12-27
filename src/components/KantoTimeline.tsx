import { useState } from 'react';
import { INCIDENT_CHAPTERS, MEDIA } from '../data/tenjikuData';
import { ArchiveImage } from './ArchiveImage';

export function KantoTimeline() {
  const [activeId, setActiveId] = useState(INCIDENT_CHAPTERS[0].id);
  const activeChapter =
    INCIDENT_CHAPTERS.find((chapter) => chapter.id === activeId) ?? INCIDENT_CHAPTERS[0];

  return (
    <section id="incident" className="border-t hairline bg-[#0E0E12] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs text-[#A69F96]">
            <span>February 22, 2006</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Yokohama Port, Pier 7</span>
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#F2EDE6]">
            The Kanto Incident
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#A69F96]">
            Five turning points tracing how Tenjiku pushed from Yokohama into Shibuya and met the
            Tokyo Manji Gang beneath the harbor floodlights.
          </p>
        </div>

        <figure className="mt-10 overflow-hidden rounded-sm border hairline bg-[#121216]">
          <div className="relative aspect-[16/9] max-h-[460px] w-full overflow-hidden">
            <ArchiveImage
              src={MEDIA.kantoPier}
              alt="Empty rain-drenched shipping container yard at Yokohama Port at night"
              fallbackTitle="Yokohama Pier 7"
              fallbackSub="February 22, 2006"
              className="h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/60 via-transparent to-transparent"
              aria-hidden="true"
            />
          </div>
          <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t hairline bg-[#0B0B0D] px-5 py-3 text-xs">
            <span className="font-display italic text-sm text-[#E7E0D7]">
              Fig. 02 — Yokohama Container Yard, site of the decisive confrontation
            </span>
            <span className="text-[11px] text-[#A69F96]">
              Credits: Original illustration · Tokyo Revengers © Ken Wakui / Kodansha &amp; LIDENFILMS
            </span>
          </figcaption>
        </figure>

        <div
          role="tablist"
          aria-label="Kanto Incident chapters"
          className="mt-10 flex gap-2 overflow-x-auto pb-2 border-b hairline"
        >
          {INCIDENT_CHAPTERS.map((chapter) => {
            const isActive = chapter.id === activeChapter.id;
            return (
              <button
                key={chapter.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveId(chapter.id)}
                className={`relative whitespace-nowrap shrink-0 px-4 py-3 text-left text-sm transition-colors ${
                  isActive
                    ? 'text-[#F2EDE6] font-semibold'
                    : 'text-[#A69F96] hover:text-[#F2EDE6]'
                }`}
              >
                <span className="font-mono text-xs mr-2 tabular-nums text-[#D95B62]">
                  {chapter.index}.
                </span>
                <span>{chapter.title}</span>
                {isActive && (
                  <span
                    className="absolute bottom-[-9px] left-0 right-0 h-[2px] bg-[#A61C24]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          <div className="lg:col-span-4 space-y-4">
            <div className="text-xs text-[#A69F96]">
              <span className="font-mono tabular-nums">{activeChapter.timeLabel}</span>
            </div>
            <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#F2EDE6]">
              {activeChapter.title}
            </h3>
            <p className="text-sm text-[#A69F96]">Location: {activeChapter.location}</p>
            <div className="pt-5 mt-5 border-t hairline">
              <div className="text-xs text-[#A69F96]">Outcome</div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#F2EDE6]">
                {activeChapter.outcome}
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 max-w-2xl space-y-5">
            <p className="font-display text-2xl leading-snug text-[#F2EDE6]">
              {activeChapter.summary}
            </p>
            <div className="h-px w-full bg-[#F2EDE6]/12" aria-hidden="true" />
            {activeChapter.narrative.map((paragraph, index) => (
              <p key={index} className="text-[15px] leading-[1.8] text-[#C8C0B6]">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
