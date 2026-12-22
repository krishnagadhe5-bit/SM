import logoUrl from '../assets/sarthimitra-logo.png';
import type { NavId } from './Navbar';

interface FooterProps {
  onSelectSection: (id: NavId) => void;
}

const FOOTER_LINKS: Array<{ id: NavId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'solutions', label: 'Solutions' },
  { id: 'technology', label: 'Technology' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact' },
];

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({ onSelectSection }: FooterProps) {
  return (
    <footer className="w-full bg-[#084B78] px-5 py-12 text-white sm:px-8 lg:px-12">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col items-start justify-between gap-8 border-b border-white/15 pb-8 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <img
            src={logoUrl}
            alt="SaarthiMitra Logo"
            className="h-10 w-10 rounded-full bg-white object-contain p-0.5"
          />
          <div>
            <div className="font-heading text-lg font-bold tracking-tight text-white">
              SaarthiMitra
            </div>
            <p className="text-xs font-medium text-white/80">
              Driving Safety, Delivering Trust
            </p>
          </div>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2"
        >
          {FOOTER_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => onSelectSection(link.id)}
              className="cursor-pointer text-sm font-medium text-white/85 transition-colors hover:text-[#FC8E31] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FC8E31]"
            >
              {link.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="mx-auto mt-6 flex w-full max-w-[1240px] flex-col justify-between gap-3 text-xs text-white/70 sm:flex-row sm:items-center">
        <p>© {CURRENT_YEAR} SaarthiMitra. All rights reserved.</p>
        <p>Initial Service Corridor: Kolhapur–Sangli, Maharashtra</p>
      </div>
    </footer>
  );
}
