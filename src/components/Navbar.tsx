import { useEffect, useState } from 'react';
import {
  ChevronDown,
  Download,
  Home,
  Info,
  Layers,
  Menu,
  MessageSquare,
  ShieldCheck,
  Wrench,
  X,
} from 'lucide-react';
import logoUrl from '../assets/sarthimitra-logo.png';

export type NavId =
  | 'home'
  | 'about'
  | 'features'
  | 'safety'
  | 'mechanics'
  | 'contact';

interface NavbarProps {
  activeId: NavId;
  onSelectSection: (id: NavId) => void;
}

interface NavItem {
  id: NavId;
  label: string;
  icon: typeof Home;
  hasDropdown?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', icon: Home, hasDropdown: true },
  { id: 'about', label: 'About', icon: Info, hasDropdown: true },
  { id: 'features', label: 'Features', icon: Layers, hasDropdown: true },
  { id: 'safety', label: 'Safety', icon: ShieldCheck, hasDropdown: true },
  { id: 'mechanics', label: 'For Mechanics', icon: Wrench, hasDropdown: true },
  { id: 'contact', label: 'Contact', icon: MessageSquare, hasDropdown: false },
];

export function Navbar({ activeId, onSelectSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isScrolled ? 'px-3 pt-3 sm:px-6' : 'px-0 pt-0'
      }`}
    >
      <div
        className={`mx-auto w-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isScrolled ? 'max-w-[1120px]' : 'max-w-[2560px]'
        }`}
      >
        <div
          className={`flex items-center justify-between gap-4 bg-gradient-to-r from-[#0E2238] via-[#102C49] to-[#0C467A] text-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isScrolled
              ? 'rounded-2xl px-4 py-2 shadow-[0_18px_44px_rgba(16,34,54,0.34)] ring-1 ring-[#0C66B0]/40 backdrop-blur-md'
              : 'rounded-none px-4 py-3 shadow-sm sm:px-8 lg:px-12'
          }`}
        >
          {/* Left: Brand Logo + SaarthiMitra */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onSelectSection('home');
            }}
            className="flex shrink-0 items-center gap-2.5 pl-1 focus:outline-none"
          >
            <img
              src={logoUrl}
              alt="SaarthiMitra Logo"
              className="h-8 w-8 rounded-full bg-white object-contain p-0.5 ring-1 ring-white/25"
            />
            <span className="text-[20px] font-semibold tracking-tight text-white">
              SaarthiMitra
            </span>
          </a>

          {/* Center: Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_ITEMS.map(({ id, label, icon: Icon, hasDropdown }) => {
              const isActive = activeId === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelectSection(id)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] transition ${
                    isActive
                      ? 'bg-[#EAF3FF] font-semibold text-[#0C66B0] shadow-xs'
                      : 'font-medium text-[#DCE9F7] hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{label}</span>
                  {hasDropdown && (
                    <ChevronDown
                      className={`h-3 w-3 shrink-0 ${
                        isActive ? 'text-[#0C66B0]' : 'text-[#9EC0E6]'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right: Download App CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F58220] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#E07114] active:scale-95 sm:text-[13px]"
            >
              <Download className="h-3.5 w-3.5 stroke-[2.3]" />
              <span>Download App</span>
              <Download className="hidden h-3.5 w-3.5 stroke-[2.3] sm:inline" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex cursor-pointer items-center justify-center rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20 lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="mt-2 space-y-1 rounded-3xl bg-[#102236] p-3 text-white shadow-xl ring-1 ring-[#0C66B0]/30 lg:hidden"
          >
            {NAV_ITEMS.map(({ id, label, icon: Icon, hasDropdown }) => {
              const isActive = activeId === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    onSelectSection(id);
                    setMobileOpen(false);
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-full px-4 py-2.5 text-sm transition ${
                    isActive
                      ? 'bg-[#EAF3FF] font-semibold text-[#0C66B0]'
                      : 'font-medium text-[#DCE9F7] hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4" />
                    {label}
                  </span>
                  {hasDropdown && <ChevronDown className="h-3.5 w-3.5" />}
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
