import React from 'react';
import { Users2, Sparkles, Compass, GitBranch, ArrowUpRight } from 'lucide-react';
import { leadershipRoles } from '../data/leadership';

export const LeadershipSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-[#8B5CF6]" />;
      case 'Compass':
        return <Compass className="w-5 h-5 text-[#22D3EE]" />;
      case 'GitBranch':
        return <GitBranch className="w-5 h-5 text-emerald-400" />;
      default:
        return <Users2 className="w-5 h-5 text-[#8B5CF6]" />;
    }
  };

  return (
    <section id="leadership" className="py-24 scroll-mt-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#151520] border border-white/[0.08] text-xs font-mono text-[#8B5CF6]">
            <Users2 className="w-3.5 h-3.5" />
            <span>COMMUNITY & LEADERSHIP</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white tracking-tight">
            Leadership & Community
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] mx-auto rounded-full" />
          <p className="text-sm sm:text-base text-zinc-400 pt-2">
            Active involvement in campus technology initiatives, open-source communities, and student innovation clubs.
          </p>
        </div>

        {/* Leadership Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {leadershipRoles.map((role, idx) => (
            <div
              key={idx}
              className="group bg-[#151520] hover:bg-[#181827] border border-white/[0.08] hover:border-[#8B5CF6]/50 rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#8B5CF6]/10 flex flex-col justify-between"
            >
              <div>
                {/* Organization Pill & Icon */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 rounded-xl bg-[#11111A] border border-white/[0.08] group-hover:border-[#8B5CF6]/40 flex items-center justify-center transition-colors">
                    {getIcon(role.icon)}
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#22D3EE] bg-[#11111A] px-2.5 py-1 rounded-md border border-white/[0.06]">
                    {role.tag}
                  </span>
                </div>

                {/* Role Title */}
                <h3 className="text-lg font-heading font-bold text-white group-hover:text-[#22D3EE] transition-colors mb-1">
                  {role.role}
                </h3>

                {/* Organization Name */}
                <h4 className="text-xs font-mono text-zinc-400 mb-4 font-medium">
                  {role.organization}
                </h4>

                {/* Description */}
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {role.description}
                </p>
              </div>

              {/* Card Footer Indicator */}
              <div className="mt-6 pt-4 border-t border-white/[0.05] flex items-center justify-between text-xs font-mono text-zinc-500">
                <span>Community Impact</span>
                <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-[#8B5CF6] transition-colors" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
