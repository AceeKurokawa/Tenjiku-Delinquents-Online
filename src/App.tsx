import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  ARCHIVE_FACTS,
  HIERARCHY_TIERS,
  MEDIA,
  TENJIKU_MEMBERS,
  type MemberGroup,
  type MemberProfile,
} from './data/tenjikuData';
import { ArchiveImage } from './components/ArchiveImage';
import { DossierDrawer } from './components/DossierDrawer';
import { Header } from './components/Header';
import { KantoTimeline } from './components/KantoTimeline';
import { MemberCrestCard } from './components/MemberCrestCard';

type FilterValue = 'all' | MemberGroup;

const FILTER_TABS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'command', label: 'Command' },
  { value: 'heavenly-kings', label: 'Heavenly Kings' },
  { value: 'toman-defectors', label: 'Former Toman' },
  { value: 'officers', label: 'Executives' },
];

export default function App() {
  const [selectedMember, setSelectedMember] = useState<MemberProfile | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMembers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return TENJIKU_MEMBERS.filter((member) => {
      const matchesGroup = activeFilter === 'all' || member.group === activeFilter;
      if (!matchesGroup) return false;
      if (!query) return true;
      return (
        member.name.toLowerCase().includes(query) ||
        member.epithet.toLowerCase().includes(query) ||
        member.role.toLowerCase().includes(query) ||
        member.kanji.toLowerCase().includes(query) ||
        member.formerAffiliation.toLowerCase().includes(query)
      );
    });
  }, [activeFilter, searchQuery]);

  const portraitMembers = filteredMembers.filter((m) => Boolean(m.image));
  const crestMembers = filteredMembers.filter((m) => !m.image);

  const openFirstDossier = () => {
    setSelectedMember(TENJIKU_MEMBERS[0]);
  };

  return (
    <div id="top" className="min-h-screen bg-[#0B0B0D] text-[#F2EDE6]">
      <Header onOpenDossiers={openFirstDossier} />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b hairline">
          <div className="relative min-h-[76vh] max-h-[820px] flex flex-col justify-end">
            <ArchiveImage
              src={MEDIA.heroHarbor}
              alt="Crimson-lit retro Japanese street district at night"
              fallbackTitle="Tenjiku"
              fallbackSub="Yokohama District"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/62 to-[#0B0B0D]/28"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#0B0B0D]/88 via-[#0B0B0D]/38 to-transparent"
              aria-hidden="true"
            />

            <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8 pb-16 pt-28">
              <div className="max-w-2xl">
                <p className="text-xs tracking-wide text-[#D7D0C7]">
                  <span>Yokohama</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>Generation S-62</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>天竺</span>
                </p>

                <h1
                  className="mt-4 font-display font-semibold leading-[1.03] tracking-tight text-[#F2EDE6]"
                  style={{ fontSize: 'clamp(2.85rem, 5.8vw, 4.75rem)' }}
                >
                  The Crimson Kingdom of Yokohama
                </h1>

                <p className="mt-5 max-w-xl text-[15px] sm:text-base leading-relaxed text-[#D7D0C7]">
                  An archival monograph on Tenjiku — the fierce street gang forged by Izana
                  Kurokawa and the S-62 Generation, remembered for the night the harbor turned
                  crimson.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <a
                    href="#chronicle"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#A61C24] px-6 py-2.5 text-sm font-semibold text-[#F2EDE6] hover:bg-[#C22730] transition-colors whitespace-nowrap shrink-0"
                  >
                    Read the Chronicle
                  </a>
                  <a
                    href="#members"
                    className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#F2EDE6] hover:text-[#D95B62] transition-colors whitespace-nowrap shrink-0 underline underline-offset-8 decoration-[#F2EDE6]/30 hover:decoration-[#D95B62]"
                  >
                    Browse Members
                  </a>
                </div>
              </div>
            </div>

            <div className="relative z-10 w-full border-t hairline bg-[#0B0B0D]/75 px-5 sm:px-8 py-2">
              <p className="mx-auto max-w-[1280px] text-[11px] text-[#A69F96] text-right">
                Credits: Submitted photography · Tenjiku Archive (tenjiku.delinquentsonline)
              </p>
            </div>
          </div>

          <div className="bg-[#0E0E12] border-t hairline">
            <dl className="mx-auto grid max-w-[1280px] grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#F2EDE6]/12">
              {ARCHIVE_FACTS.map((fact) => (
                <div key={fact.label} className="px-5 sm:px-8 py-6">
                  <dt className="text-xs text-[#A69F96]">{fact.label}</dt>
                  <dd className="mt-1.5 font-display text-2xl sm:text-[26px] font-semibold text-[#F2EDE6] tabular-nums">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Chronicle & Ideology (Asymmetric Editorial Canvas) */}
        <section id="chronicle" className="py-20 lg:py-28">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <article className="lg:col-span-7 max-w-2xl">
                <p className="text-xs text-[#A69F96]">
                  <span>01. Origin & Doctrine</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>2005–2006</span>
                </p>
                <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#F2EDE6]">
                  A Kingdom Forged in Isolation
                </h2>

                <div className="mt-8 space-y-6 text-[16px] leading-[1.82] text-[#CFC7BD]">
                  <p className="first-letter:font-display first-letter:text-6xl first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.82] first-letter:text-[#A61C24]">
                    Unlike the brotherhood that defined Tokyo’s strongest gangs, Tenjiku emerged
                    from the cold steel corridors of juvenile reformatories and Yokohama’s rain-worn
                    docks. Founded by Izana Kurokawa alongside the infamous delinquents born in
                    1987 and 1988, the group bore a singular mandate: build an empire where loyalty
                    was commanded by dread rather than warmth.
                  </p>
                  <p>
                    Their uniform left no room for subtlety. Tailored deep crimson coats turned
                    every street corner into a deliberate warning—signaling that the S-62
                    Generation had outgrown local turf wars and set its sights directly across
                    Tokyo Bay.
                  </p>
                  <p>
                    Under Tetta Kisaki’s strategic hand, Tenjiku absorbed defeated factions,
                    courted defectors from inside rival divisions, and brought more than four
                    hundred fighters under a single banner before converging on Yokohama Pier in
                    February 2006.
                  </p>
                </div>

                <figure className="mt-12 border-y hairline py-8">
                  <blockquote className="font-display text-3xl sm:text-[34px] italic leading-snug text-[#F2EDE6]">
                    “A king does not ask to be loved by the streets he claims. He only needs them to
                    remember his name.”
                  </blockquote>
                  <figcaption className="mt-4 text-xs text-[#A69F96]">
                    Tenjiku doctrine recorded across the Yokohama S-62 dossier
                  </figcaption>
                </figure>
              </article>

              <aside className="lg:col-span-5 space-y-8">
                <figure className="overflow-hidden rounded-sm border hairline bg-[#121216]">
                  <div className="bg-white p-4">
                    <ArchiveImage
                      src={MEDIA.uniformStudy}
                      alt="Front and back view of the crimson Tenjiku tokkōfuku uniform with emblem and calligraphy"
                      fallbackTitle="Tenjiku Uniform"
                      fallbackSub="Tokkōfuku Study"
                      className="aspect-square w-full object-contain"
                    />
                  </div>
                  <figcaption className="border-t hairline px-5 py-4 space-y-1.5">
                    <div className="font-display italic text-sm text-[#C8C0B6]">
                      Fig. 01 — Front and back view of the crimson Tenjiku tokkōfuku uniform bearing the Yokohama emblem
                    </div>
                    <div className="text-[11px] text-[#A69F96]">
                      Credits: Submitted image · Tenjiku design © Ken Wakui / Kodansha &amp; LIDENFILMS
                    </div>
                  </figcaption>
                </figure>

                <div className="border-t hairline pt-6">
                  <h3 className="text-xs font-medium text-[#A69F96]">Defining Traits</h3>
                  <dl className="mt-4 divide-y divide-[#F2EDE6]/10">
                    <div className="py-3.5 flex items-baseline justify-between gap-4">
                      <dt className="text-sm text-[#A69F96]">Origin Cohort</dt>
                      <dd className="text-sm text-[#F2EDE6]">S-62 Generation</dd>
                    </div>
                    <div className="py-3.5 flex items-baseline justify-between gap-4">
                      <dt className="text-sm text-[#A69F96]">Color Signature</dt>
                      <dd className="text-sm text-[#F2EDE6]">Crimson Lacquer Red</dd>
                    </div>
                    <div className="py-3.5 flex items-baseline justify-between gap-4">
                      <dt className="text-sm text-[#A69F96]">Primary Rival</dt>
                      <dd className="text-sm text-[#F2EDE6]">Tokyo Manji Gang</dd>
                    </div>
                    <div className="py-3.5 flex items-baseline justify-between gap-4">
                      <dt className="text-sm text-[#A69F96]">Command Seat</dt>
                      <dd className="text-sm text-[#F2EDE6]">Four Heavenly Kings</dd>
                    </div>
                  </dl>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Command Hierarchy Section */}
        <section id="hierarchy" className="border-t hairline bg-[#0E0E12] py-20 lg:py-28">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs text-[#A69F96]">02. Chain of Command</p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#F2EDE6]">
                Structure of the Empire
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#A69F96]">
                Select any officer below to inspect their complete archival record, fighting
                profile, and recorded ties inside Tenjiku.
              </p>
            </div>

            <div className="mt-12 divide-y divide-[#F2EDE6]/12 border-y hairline">
              {HIERARCHY_TIERS.map((tier) => (
                <div
                  key={tier.level}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 py-9 items-start"
                >
                  <div className="lg:col-span-4">
                    <span className="font-mono text-xs text-[#D95B62] tabular-nums">
                      {tier.level}
                    </span>
                    <h3 className="mt-2 font-display text-3xl font-semibold text-[#F2EDE6]">
                      {tier.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A69F96] max-w-sm">
                      {tier.description}
                    </p>
                  </div>

                  <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {tier.memberIds.map((id) => {
                      const member = TENJIKU_MEMBERS.find((m) => m.id === id);
                      if (!member) return null;
                      return (
                        <button
                          key={member.id}
                          type="button"
                          onClick={() => setSelectedMember(member)}
                          className="group flex items-center justify-between gap-4 rounded-sm border hairline bg-[#121216] px-5 py-4 text-left transition-colors duration-200 hover:border-[#F2EDE6]/32 hover:bg-[#17171C]"
                        >
                          <div className="min-w-0">
                            <div className="text-xs text-[#A69F96] truncate">
                              <span>{member.role}</span>
                              <span className="mx-1.5" aria-hidden="true">·</span>
                              <span className="font-mono tabular-nums">{member.archiveNo}</span>
                            </div>
                            <div className="mt-1 font-display text-2xl font-semibold text-[#F2EDE6] truncate">
                              {member.name}
                            </div>
                            <div className="text-xs text-[#C8C0B6] truncate">{member.epithet}</div>
                          </div>
                          <span
                            aria-hidden="true"
                            className="shrink-0 text-sm text-[#A61C24] transition-transform duration-200 group-hover:translate-x-1"
                          >
                            →
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Member Roster & Interactive Dossiers */}
        <section id="members" className="border-t hairline py-20 lg:py-28">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="max-w-xl">
                <p className="text-xs text-[#A69F96]">
                  <span>03. Personnel Dossiers</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span className="tabular-nums">{filteredMembers.length} records</span>
                </p>
                <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#F2EDE6]">
                  Key Figures of Tenjiku
                </h2>
              </div>

              <div className="relative w-full lg:w-72">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A69F96]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, role, or epithet"
                  aria-label="Search Tenjiku members"
                  className="h-11 w-full rounded-sm border hairline bg-[#121216] pl-10 pr-9 text-sm text-[#F2EDE6] placeholder:text-[#7E776F] focus:border-[#A61C24] focus:outline-none transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#A69F96] hover:text-[#F2EDE6]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-1.5 border-b hairline pb-4">
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setActiveFilter(tab.value)}
                    className={`whitespace-nowrap shrink-0 rounded-sm px-3.5 py-2 text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-[#A61C24] text-[#F2EDE6]'
                        : 'text-[#A69F96] hover:bg-[#17171C] hover:text-[#F2EDE6]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {filteredMembers.length === 0 ? (
              <div className="mt-12 rounded-sm border hairline bg-[#121216] px-6 py-16 text-center">
                <p className="font-display text-2xl text-[#F2EDE6]">No matching dossiers found</p>
                <p className="mt-2 text-sm text-[#A69F96]">
                  Try clearing your search or switching the division filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilter('all');
                    setSearchQuery('');
                  }}
                  className="mt-5 inline-flex min-h-[40px] items-center rounded-sm border hairline-strong px-4 py-2 text-xs font-medium text-[#F2EDE6] hover:bg-[#17171C] transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="mt-10 space-y-12">
                {portraitMembers.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                    {portraitMembers.map((member) => (
                      <button
                        key={member.id}
                        type="button"
                        onClick={() => setSelectedMember(member)}
                        className="group flex flex-col text-left rounded-sm border hairline bg-[#121216] overflow-hidden transition-colors duration-200 hover:border-[#F2EDE6]/32 hover:bg-[#16161B] h-full"
                      >
                        <div className="flex flex-col border-b hairline bg-[#0E0E11]">
                          <div className="relative aspect-square w-full overflow-hidden">
                            <ArchiveImage
                              src={member.image}
                              alt={member.imageAlt || member.name}
                              fallbackTitle={member.name}
                              fallbackSub={member.role}
                              className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                            <div
                              className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/80 via-transparent to-transparent"
                              aria-hidden="true"
                            />
                            <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs text-[#E7E0D7]">
                              <span className="font-mono tabular-nums">{member.archiveNo}</span>
                              <span className="font-display tracking-widest">{member.kanji}</span>
                            </div>
                          </div>
                          <div className="border-t hairline bg-[#0B0B0D] px-4 py-2 text-[11px] text-[#A69F96] truncate">
                            {member.imageCredit || 'Credits: Tokyo Revengers Anime · © Ken Wakui / Kodansha & LIDENFILMS'}
                          </div>
                        </div>

                        <div className="flex flex-1 flex-col p-5">
                          <div className="flex items-center gap-2 text-xs text-[#A69F96]">
                            <span>{member.role}</span>
                            <span aria-hidden="true">·</span>
                            <span>{member.generation}</span>
                          </div>
                          <h3 className="mt-2 font-display text-3xl font-semibold text-[#F2EDE6] group-hover:text-white transition-colors">
                            {member.name}
                          </h3>
                          <p className="mt-1 font-display italic text-base text-[#C4BCB2]">
                            {member.epithet}
                          </p>
                          <p className="mt-3 text-sm leading-relaxed text-[#A69F96] line-clamp-3 flex-1">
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
                    ))}
                  </div>
                )}

                {crestMembers.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                    {crestMembers.map((member) => (
                      <MemberCrestCard
                        key={member.id}
                        member={member}
                        onSelect={setSelectedMember}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Kanto Incident Interactive Timeline */}
        <KantoTimeline />
      </main>

      <footer className="border-t hairline bg-[#0B0B0D] py-12">
        <div className="mx-auto flex max-w-[1280px] flex-col sm:flex-row sm:items-center justify-between gap-6 px-5 sm:px-8">
          <div>
            <div className="font-display text-2xl font-semibold text-[#F2EDE6]">Tenjiku</div>
            <p className="mt-1 text-xs text-[#A69F96]">
              <span>tenjiku.delinquentsonline</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>Unofficial fan monograph inspired by Ken Wakui’s Tokyo Revengers.</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#A69F96]">
            <a href="#chronicle" className="hover:text-[#F2EDE6] transition-colors">
              Chronicle
            </a>
            <a href="#hierarchy" className="hover:text-[#F2EDE6] transition-colors">
              Hierarchy
            </a>
            <a href="#members" className="hover:text-[#F2EDE6] transition-colors">
              Members
            </a>
            <a href="#incident" className="hover:text-[#F2EDE6] transition-colors">
              Incident
            </a>
          </div>
        </div>
      </footer>

      <DossierDrawer
        member={selectedMember}
        allMembers={TENJIKU_MEMBERS}
        onClose={() => setSelectedMember(null)}
        onSelectMember={setSelectedMember}
      />
    </div>
  );
}
