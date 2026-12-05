import logoUrl from '../assets/sarthimitra-logo.png';
import type { NavId } from './Navbar';

interface FooterProps {
  onSelectSection: (id: NavId) => void;
}

const FOOTER_LINKS: Array<{ id: NavId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'features', label: 'Features' },
  { id: 'safety', label: 'Safety' },
  { id: 'mechanics', label: 'For Mechanics' },
  { id: 'contact', label: 'Contact' },
];

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({ onSelectSection }: FooterProps) {
  return (
    <footer className="w-full bg-gradient-to-r from-[#0E2238] via-[#102C49] to-[#0C467A] px-4 py-10 text-white sm:px-8 lg:px-12">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-3">
          <img
            src={logoUrl}
            alt="SaarthiMitra Logo"
            className="h-9 w-9 rounded-full bg-white object-contain p-0.5"
          />
          <div>
            <div className="text-base font-bold tracking-tight text-white">
              SaarthiMitra
            </div>
            <p className="text-xs text-[#DCE9F7]">
              Driving Safety, Delivering Trust
            </p>
          </div>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap justify-center gap-x-5 gap-y-2"
        >
          {FOOTER_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => onSelectSection(link.id)}
              className="cursor-pointer text-xs font-medium text-[#DCE9F7] transition hover:text-[#F58220]"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <p className="text-xs text-[#9EC0E6]">
          © {CURRENT_YEAR} SaarthiMitra. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
