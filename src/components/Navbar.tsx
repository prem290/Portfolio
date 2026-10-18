import React, { useState, useEffect } from 'react';
import { Menu, X, FileDown, Sparkles } from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Track active section
      const sections = navItems.map((item) => item.href.substring(1));
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0A0A0F]/85 backdrop-blur-md border-b border-white/[0.08] shadow-lg shadow-black/30 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo / Monogram */}
        <a
          href="#home"
          className="group flex items-center space-x-2.5 focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/50 rounded-lg p-1"
          aria-label="Mahendrakar Premkumar - Home"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#8B5CF6] to-[#22D3EE] flex items-center justify-center font-heading font-bold text-white text-base shadow-md shadow-[#8B5CF6]/20 group-hover:scale-105 transition-transform">
            MP
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-semibold text-sm sm:text-base text-zinc-100 tracking-tight group-hover:text-white transition-colors">
              M. Premkumar
            </span>
            <span className="text-[10px] font-mono text-[#22D3EE] tracking-wider uppercase -mt-0.5">
              AI & ML Engineer
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1 bg-[#151520]/80 border border-white/[0.06] px-3 py-1.5 rounded-full backdrop-blur-md shadow-inner">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <a
                key={item.label}
                href={item.href}
                className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all duration-200 relative ${
                  isActive
                    ? 'text-white bg-gradient-to-r from-[#8B5CF6]/30 to-[#22D3EE]/20 border border-[#8B5CF6]/50 shadow-sm'
                    : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.04]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right CTA / Action */}
        <div className="hidden sm:flex items-center space-x-3">
          <a
            href="/resume.pdf"
            download="Premkumar_Mahendrakar_Resume.pdf"
            className="flex items-center space-x-2 text-xs font-medium px-4 py-2 rounded-xl bg-[#151520] hover:bg-[#1E1E2E] text-zinc-200 hover:text-white border border-white/[0.1] hover:border-[#8B5CF6]/50 transition-all duration-200 shadow-sm hover:shadow-[#8B5CF6]/10"
            aria-label="Download Resume PDF"
          >
            <FileDown className="w-3.5 h-3.5 text-[#22D3EE]" />
            <span>Resume</span>
          </a>
          <a
            href="#contact"
            className="flex items-center space-x-1.5 text-xs font-medium px-4 py-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-[#9333EA] hover:to-[#6366F1] text-white transition-all duration-200 shadow-md shadow-[#8B5CF6]/25 hover:shadow-lg hover:shadow-[#8B5CF6]/35 hover:-translate-y-0.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Connect</span>
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="flex lg:hidden items-center space-x-2">
          <a
            href="/resume.pdf"
            download="Premkumar_Mahendrakar_Resume.pdf"
            className="sm:hidden p-2 text-zinc-300 hover:text-white bg-[#151520] border border-white/10 rounded-xl"
            aria-label="Download Resume"
          >
            <FileDown className="w-4 h-4 text-[#22D3EE]" />
          </a>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-[#151520] border border-transparent hover:border-white/10 focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="lg:hidden border-b border-white/[0.08] bg-[#0A0A0F]/95 backdrop-blur-xl px-4 pt-3 pb-6 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col space-y-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={closeMenu}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-gradient-to-r from-[#8B5CF6]/20 to-[#22D3EE]/10 text-white border border-[#8B5CF6]/30'
                      : 'text-zinc-300 hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="pt-3 mt-2 border-t border-white/[0.08] flex flex-col sm:hidden space-y-2">
              <a
                href="/resume.pdf"
                download="Premkumar_Mahendrakar_Resume.pdf"
                onClick={closeMenu}
                className="flex items-center justify-center space-x-2 w-full py-2.5 rounded-xl bg-[#151520] text-zinc-200 text-sm font-medium border border-white/10"
              >
                <FileDown className="w-4 h-4 text-[#22D3EE]" />
                <span>Download Resume</span>
              </a>
              <a
                href="#contact"
                onClick={closeMenu}
                className="flex items-center justify-center space-x-2 w-full py-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white text-sm font-medium shadow-md shadow-[#8B5CF6]/20"
              >
                <Sparkles className="w-4 h-4" />
                <span>Let's Connect</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
