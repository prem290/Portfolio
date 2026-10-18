import React from 'react';
import { GraduationCap, Award, Calendar, Building2, Sparkles, BookOpen } from 'lucide-react';
import { educationData } from '../data/education';

export const EducationSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'GraduationCap':
        return <GraduationCap className="w-5 h-5 text-[#8B5CF6]" />;
      case 'BookOpen':
        return <BookOpen className="w-5 h-5 text-[#22D3EE]" />;
      case 'Award':
        return <Award className="w-5 h-5 text-amber-400" />;
      default:
        return <GraduationCap className="w-5 h-5 text-[#8B5CF6]" />;
    }
  };

  return (
    <section id="education" className="py-24 scroll-mt-20 relative bg-[#0D0D14]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#151520] border border-white/[0.08] text-xs font-mono text-[#22D3EE]">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC FOUNDATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white tracking-tight">
            Education
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] mx-auto rounded-full" />
          <p className="text-sm sm:text-base text-zinc-400 pt-2">
            Academic achievements and coursework in Computer Science, Artificial Intelligence, and Mathematics.
          </p>
        </div>

        {/* Education Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {educationData.map((item, idx) => (
            <div
              key={idx}
              className={`group bg-[#151520] hover:bg-[#181827] border rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between ${
                idx === 0
                  ? 'border-[#8B5CF6]/40 hover:border-[#8B5CF6]/70 shadow-lg shadow-[#8B5CF6]/5'
                  : 'border-white/[0.08] hover:border-white/20'
              }`}
            >
              <div>
                {/* Header Icon & Score Badge */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 rounded-xl bg-[#11111A] border border-white/[0.08] group-hover:border-[#8B5CF6]/40 flex items-center justify-center transition-colors">
                    {getIcon(item.icon)}
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block">
                      {item.gradeLabel}
                    </span>
                    <span className="text-sm font-mono font-bold text-[#22D3EE] bg-[#11111A] px-2.5 py-0.5 rounded border border-[#22D3EE]/20">
                      {item.gradeValue}
                    </span>
                  </div>
                </div>

                {/* Degree / Level */}
                <h3 className="text-lg font-heading font-bold text-white group-hover:text-[#8B5CF6] transition-colors mb-1">
                  {item.degree}
                </h3>

                {/* Field of Study if present */}
                {item.field && (
                  <p className="text-xs font-mono text-[#8B5CF6] mb-3">
                    {item.field}
                  </p>
                )}

                {/* Institution */}
                <div className="flex items-center space-x-1.5 text-xs text-zinc-300 mb-2">
                  <Building2 className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                  <span className="font-medium">{item.institution}</span>
                </div>

                {/* Duration if present */}
                {item.duration && (
                  <div className="flex items-center space-x-1.5 text-xs font-mono text-zinc-400 mb-4">
                    <Calendar className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                    <span>{item.duration}</span>
                  </div>
                )}

                {/* Description */}
                {item.description && (
                  <p className="text-xs text-zinc-400 leading-relaxed mt-3">
                    {item.description}
                  </p>
                )}
              </div>

              {/* Card Footer indicator */}
              <div className="mt-6 pt-4 border-t border-white/[0.05] flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span>{idx === 0 ? 'Undergraduate Degree' : 'Schooling'}</span>
                {idx === 0 && (
                  <span className="inline-flex items-center space-x-1 text-[#8B5CF6]">
                    <Sparkles className="w-3 h-3" />
                    <span>Current</span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
