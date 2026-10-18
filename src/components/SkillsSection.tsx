import React from 'react';
import { 
  Code2, 
  Brain, 
  Layout, 
  Server, 
  Database, 
  Wrench, 
  Sparkles,
  Layers
} from 'lucide-react';
import { skillCategories } from '../data/skills';

export const SkillsSection: React.FC = () => {
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-5 h-5 text-[#8B5CF6]" />;
      case 'Brain':
        return <Brain className="w-5 h-5 text-[#22D3EE]" />;
      case 'Layout':
        return <Layout className="w-5 h-5 text-[#A78BFA]" />;
      case 'Server':
        return <Server className="w-5 h-5 text-[#38BDF8]" />;
      case 'Database':
        return <Database className="w-5 h-5 text-emerald-400" />;
      case 'Wrench':
        return <Wrench className="w-5 h-5 text-amber-400" />;
      default:
        return <Layers className="w-5 h-5 text-[#8B5CF6]" />;
    }
  };

  return (
    <section id="skills" className="py-24 scroll-mt-20 relative bg-[#0D0D14]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#151520] border border-white/[0.08] text-xs font-mono text-[#22D3EE]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>TECHNICAL CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white tracking-tight">
            Technical Skills
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] mx-auto rounded-full" />
          <p className="text-sm sm:text-base text-zinc-400 pt-2">
            Practical competencies acquired through hands-on development, academic coursework, and industry internships.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <div
              key={idx}
              className="group bg-[#151520] hover:bg-[#181826] border border-white/[0.08] hover:border-[#8B5CF6]/40 rounded-2xl p-6 transition-all duration-300 hover:shadow-lg hover:shadow-[#8B5CF6]/5 flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-center space-x-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-[#11111A] border border-white/[0.08] group-hover:border-[#8B5CF6]/30 flex items-center justify-center transition-colors">
                    {getCategoryIcon(category.icon)}
                  </div>
                  <h3 className="font-heading font-semibold text-base sm:text-lg text-white group-hover:text-zinc-100 transition-colors">
                    {category.title}
                  </h3>
                </div>

                {/* Technology Badges */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-mono bg-[#11111A] hover:bg-[#1C1C2A] text-zinc-300 hover:text-white border border-white/[0.06] hover:border-[#22D3EE]/40 transition-all duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom detail */}
              <div className="mt-6 pt-3 border-t border-white/[0.04] flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span>{category.skills.length} Technologies</span>
                <span className="text-[#8B5CF6] group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
