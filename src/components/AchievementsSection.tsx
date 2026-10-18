import React from 'react';
import { 
  Trophy, 
  Globe, 
  Cpu, 
  Award, 
  GitPullRequest, 
  Users, 
  Sparkles 
} from 'lucide-react';
import { achievementsData } from '../data/achievements';

export const AchievementsSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Globe':
        return <Globe className="w-5 h-5 text-[#8B5CF6]" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-[#22D3EE]" />;
      case 'Award':
        return <Award className="w-5 h-5 text-amber-400" />;
      case 'GitPullRequest':
        return <GitPullRequest className="w-5 h-5 text-emerald-400" />;
      case 'Users':
        return <Users className="w-5 h-5 text-[#A78BFA]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#8B5CF6]" />;
    }
  };

  return (
    <section id="achievements" className="py-20 scroll-mt-20 relative bg-[#0D0D14]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#151520] border border-white/[0.08] text-xs font-mono text-[#22D3EE]">
            <Trophy className="w-3.5 h-3.5" />
            <span>TRACK RECORD</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white tracking-tight">
            Achievements & Highlights
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] mx-auto rounded-full" />
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
          {achievementsData.map((item, idx) => (
            <div
              key={idx}
              className="group bg-[#151520] hover:bg-[#181827] border border-white/[0.08] hover:border-[#8B5CF6]/40 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex items-start space-x-4"
            >
              <div className="w-11 h-11 rounded-xl bg-[#11111A] border border-white/[0.08] group-hover:border-[#8B5CF6]/30 flex items-center justify-center shrink-0 transition-colors">
                {getIcon(item.icon)}
              </div>

              <div className="space-y-1.5 flex-1">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#22D3EE]">
                  {item.tag}
                </span>
                <p className="text-sm text-zinc-300 font-medium leading-relaxed group-hover:text-white transition-colors">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
