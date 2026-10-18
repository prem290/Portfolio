import React from 'react';
import { ArrowRight, FileDown, Terminal, Award, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { profileData } from '../data/profile';
import { ProfilePhoto } from './ProfilePhoto';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden"
    >
      {/* Background ambient lighting effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-to-tr from-[#8B5CF6]/15 to-[#22D3EE]/10 rounded-full blur-[130px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-10 w-72 h-72 bg-[#8B5CF6]/10 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#22D3EE]/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Subtle grid pattern background */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none -z-10" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & Calls to Action */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
            
            {/* Status Pill Badge */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#151520] border border-white/[0.08] shadow-sm backdrop-blur-sm">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8B5CF6] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#8B5CF6]"></span>
              </span>
              <span className="text-xs font-mono text-zinc-300">
                B.Tech AI & ML Student · CGPA {profileData.cgpa}
              </span>
            </div>

            {/* Main Name & Headline */}
            <div className="space-y-3">
              <h2 className="text-sm uppercase tracking-widest font-mono text-[#22D3EE] font-semibold">
                {profileData.name}
              </h2>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold text-white tracking-tight leading-[1.1]">
                Engineering{' '}
                <span className="bg-gradient-to-r from-[#8B5CF6] via-[#A78BFA] to-[#22D3EE] bg-clip-text text-transparent">
                  Intelligent Systems.
                </span>{' '}
                <br className="hidden sm:inline" />
                Building What's Next.
              </h1>
            </div>

            {/* Description / Summary */}
            <p className="text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed font-normal">
              {profileData.summary}
            </p>

            {/* Quick Context Highlights */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-mono text-zinc-400 pt-1">
              <div className="flex items-center space-x-1.5 bg-[#11111A] border border-white/[0.06] px-3 py-1.5 rounded-lg">
                <MapPin className="w-3.5 h-3.5 text-[#8B5CF6]" />
                <span>Garden City University</span>
              </div>
              <div className="flex items-center space-x-1.5 bg-[#11111A] border border-white/[0.06] px-3 py-1.5 rounded-lg">
                <Terminal className="w-3.5 h-3.5 text-[#22D3EE]" />
                <span>Agentic AI & RAG</span>
              </div>
              <div className="flex items-center space-x-1.5 bg-[#11111A] border border-white/[0.06] px-3 py-1.5 rounded-lg">
                <Award className="w-3.5 h-3.5 text-amber-400" />
                <span>CGPA 9.33 / 10.0</span>
              </div>
            </div>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto pt-2">
              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#7C3AED] to-[#6366F1] text-white text-sm font-semibold shadow-lg shadow-[#8B5CF6]/25 hover:shadow-xl hover:shadow-[#8B5CF6]/40 hover:-translate-y-0.5 transition-all duration-200 group"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href={profileData.resumeUrl}
                download="Premkumar_Mahendrakar_Resume.pdf"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2.5 px-6 py-3.5 rounded-xl bg-[#151520] hover:bg-[#1C1C2B] text-zinc-200 hover:text-white border border-white/[0.1] hover:border-[#8B5CF6]/50 text-sm font-semibold shadow-sm hover:shadow-md transition-all duration-200"
              >
                <FileDown className="w-4 h-4 text-[#22D3EE]" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4 pt-4 border-t border-white/[0.06] w-full justify-center lg:justify-start">
              <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider">
                Connect:
              </span>
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1.5 text-xs text-zinc-400 hover:text-white bg-[#151520] hover:bg-[#1E1E2C] border border-white/[0.08] hover:border-white/20 px-3 py-1.5 rounded-lg transition-colors"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4 text-[#8B5CF6]" />
                <span>GitHub</span>
              </a>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1.5 text-xs text-zinc-400 hover:text-white bg-[#151520] hover:bg-[#1E1E2C] border border-white/[0.08] hover:border-[#22D3EE]/40 px-3 py-1.5 rounded-lg transition-colors"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4 text-[#22D3EE]" />
                <span>LinkedIn</span>
              </a>
            </div>

          </div>

          {/* Right Column: Actual Profile Photo */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <ProfilePhoto
              src={profileData.profileImage}
              alt="Mahendrakar Premkumar - AI/ML Student & Developer"
            />
          </div>

        </div>
      </div>
    </section>
  );
};
