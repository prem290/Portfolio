import React from 'react';
import { Bot, Layers, Lightbulb, Sparkles, CheckCircle2 } from 'lucide-react';
import { profileData } from '../data/profile';

export const AboutSection: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Bot':
        return <Bot className="w-6 h-6 text-[#8B5CF6]" />;
      case 'Layers':
        return <Layers className="w-6 h-6 text-[#22D3EE]" />;
      case 'Lightbulb':
        return <Lightbulb className="w-6 h-6 text-amber-400" />;
      default:
        return <Sparkles className="w-6 h-6 text-[#8B5CF6]" />;
    }
  };

  return (
    <section id="about" className="py-24 scroll-mt-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#151520] border border-white/[0.08] text-xs font-mono text-[#8B5CF6]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>BACKGROUND & VISION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white tracking-tight">
            About Me
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] mx-auto rounded-full" />
        </div>

        {/* Narrative & Focus */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-8 space-y-5 text-base sm:text-lg text-zinc-300 leading-relaxed">
            <p className="bg-[#151520]/40 p-6 rounded-2xl border border-white/[0.05] shadow-inner">
              {profileData.aboutText.p1}
            </p>
            <p className="text-zinc-400">
              {profileData.aboutText.p2}
            </p>
            <p className="text-zinc-400 border-l-2 border-[#8B5CF6] pl-4 italic">
              "{profileData.aboutText.p3}"
            </p>
          </div>

          {/* Quick Pillars */}
          <div className="lg:col-span-4 bg-[#11111A] border border-white/[0.08] rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-mono uppercase tracking-wider text-zinc-400 font-semibold flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
              <span>Core Specializations</span>
            </h3>
            <ul className="space-y-3">
              {[
                'Agentic AI Workflows & Orchestration',
                'Retrieval-Augmented Generation (RAG)',
                'FastAPI & Microservices Backend',
                'Exploratory Data Analysis & ML',
                'Applied Student Tech Community Leadership',
              ].map((item, idx) => (
                <li key={idx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-[#8B5CF6] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Three Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {profileData.highlightCards.map((card, idx) => (
            <div
              key={idx}
              className="group relative bg-[#151520] hover:bg-[#181825] border border-white/[0.08] hover:border-[#8B5CF6]/50 rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#8B5CF6]/10 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#11111A] border border-white/[0.08] group-hover:border-[#8B5CF6]/40 flex items-center justify-center transition-colors">
                  {getIcon(card.icon)}
                </div>
                <h3 className="text-lg font-heading font-semibold text-white group-hover:text-[#22D3EE] transition-colors">
                  {card.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {card.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.05] flex items-center justify-between text-xs font-mono text-zinc-500">
                <span>Pillar 0{idx + 1}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6] opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
