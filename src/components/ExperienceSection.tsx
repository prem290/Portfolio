import React from 'react';
import { Briefcase, Calendar, Building2 } from 'lucide-react';
import { experiences } from '../data/experience';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-24 scroll-mt-20 relative bg-[#0D0D14]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#151520] border border-white/[0.08] text-xs font-mono text-[#22D3EE]">
            <Briefcase className="w-3.5 h-3.5" />
            <span>INDUSTRY INTERNSHIPS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white tracking-tight">
            Professional Experience
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] mx-auto rounded-full" />
          <p className="text-sm sm:text-base text-zinc-400 pt-2">
            Applied technical internships contributing to agentic workflows, machine learning models, and enterprise data analytics.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical central/left timeline spine */}
          <div className="absolute top-4 bottom-4 left-4 sm:left-1/2 -translate-x-1/2 w-0.5 bg-gradient-to-b from-[#8B5CF6] via-[#22D3EE]/50 to-transparent" />

          <div className="space-y-12">
            {experiences.map((exp, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={exp.id}
                  className={`relative flex flex-col sm:flex-row items-start sm:items-center ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Node Point */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#151520] border-2 border-[#8B5CF6] shadow-md shadow-[#8B5CF6]/30 flex items-center justify-center z-10">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#22D3EE]" />
                  </div>

                  {/* Spacer for alternate side on desktop */}
                  <div className="hidden sm:block sm:w-1/2" />

                  {/* Content Card */}
                  <div className="pl-12 sm:pl-0 sm:w-1/2 w-full">
                    <div
                      className={`group bg-[#151520] hover:bg-[#181827] border border-white/[0.08] hover:border-[#8B5CF6]/50 rounded-2xl p-6 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-[#8B5CF6]/5 ${
                        isEven ? 'sm:mr-8' : 'sm:ml-8'
                      }`}
                    >
                      {/* Duration & Tag */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center space-x-1.5 text-xs font-mono text-[#22D3EE] bg-[#11111A] px-2.5 py-1 rounded-md border border-white/[0.05]">
                          <Calendar className="w-3 h-3" />
                          <span>{exp.duration}</span>
                        </span>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 bg-white/[0.04] px-2 py-0.5 rounded">
                          {exp.type}
                        </span>
                      </div>

                      {/* Role & Company */}
                      <h3 className="text-lg font-heading font-bold text-white group-hover:text-[#8B5CF6] transition-colors">
                        {exp.role}
                      </h3>
                      <div className="flex items-center space-x-1.5 text-xs font-mono text-zinc-300 mt-1 mb-4">
                        <Building2 className="w-3.5 h-3.5 text-zinc-500" />
                        <span>{exp.company}</span>
                      </div>

                      {/* Description */}
                      <p className="text-sm text-zinc-400 leading-relaxed mb-4">
                        {exp.description}
                      </p>

                      {/* Skills Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.05]">
                        {exp.skills.map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#11111A] text-zinc-400 border border-white/[0.04]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
