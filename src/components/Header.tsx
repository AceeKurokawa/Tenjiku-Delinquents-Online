import { useEffect, useState } from 'react';

interface HeaderProps {
  onOpenDossiers: () => void;
}

const NAV_LINKS = [
  { href: '#chronicle', label: 'Chronicle' },
  { href: '#hierarchy', label: 'Hierarchy' },
  { href: '#members', label: 'Members' },
  { href: '#incident', label: 'Incident' },
] as const;

export function Header({ onOpenDossiers }: HeaderProps) {
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(scrollTop > 24);
      setProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b hairline transition-colors duration-200 ${
        scrolled ? 'bg-[#0B0B0D]/92 backdrop-blur-md' : 'bg-[#0B0B0D]/75 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#top"
          className="font-display text-2xl font-semibold tracking-wide text-[#F2EDE6] whitespace-nowrap shrink-0 hover:text-[#F2EDE6]/85 transition-colors"
        >
          Tenjiku
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A69F96]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#F2EDE6] transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#A61C24] after:transition-all after:duration-200 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={onOpenDossiers}
          className="whitespace-nowrap shrink-0 rounded-sm bg-[#A61C24] px-4 py-2 text-xs font-semibold tracking-wide text-[#F2EDE6] hover:bg-[#C22730] transition-colors"
        >
          View Dossiers
        </button>
      </div>

      <div
        className="h-px bg-[#A61C24] transition-[transform] duration-150 ease-out origin-left"
        style={{ transform: `scaleX(${progress / 100})` }}
        aria-hidden="true"
      />
    </header>
  );
}
