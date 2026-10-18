import React from 'react';
import { Mail, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { profileData } from '../data/profile';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#0A0A0F] py-12 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-[#8B5CF6]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/[0.06]">
          
          {/* Identity & Quote */}
          <div className="space-y-2 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start space-x-2.5">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#8B5CF6] to-[#22D3EE] flex items-center justify-center font-heading font-bold text-white text-xs">
                MP
              </div>
              <span className="font-heading font-bold text-white text-base">
                {profileData.name}
              </span>
            </div>
            <p className="text-xs text-zinc-400 italic max-w-md">
              “Building intelligent solutions through AI, engineering, and innovation.”
            </p>
          </div>

          {/* Social Links & Back to Top */}
          <div className="flex items-center space-x-4">
            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl bg-[#151520] hover:bg-[#1E1E2C] border border-white/[0.08] hover:border-white/20 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl bg-[#151520] hover:bg-[#1E1E2C] border border-white/[0.08] hover:border-[#22D3EE]/40 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${profileData.email}`}
              className="w-9 h-9 rounded-xl bg-[#151520] hover:bg-[#1E1E2C] border border-white/[0.08] hover:border-[#8B5CF6]/40 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
              aria-label="Send Email"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              className="w-9 h-9 rounded-xl bg-[#151520] hover:bg-[#1E1E2C] border border-white/[0.08] hover:border-[#8B5CF6]/50 flex items-center justify-center text-zinc-400 hover:text-[#22D3EE] transition-colors ml-2"
              aria-label="Scroll back to top of page"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom Credits & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-zinc-400 gap-3">
          <p>
            © {currentYear} {profileData.name}. All rights reserved.
          </p>
          <div className="flex items-center space-x-4">
            <span>B.Tech AI & ML · Garden City University</span>
            <span>•</span>
            <span className="text-[#22D3EE]">Bangalore, India</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
