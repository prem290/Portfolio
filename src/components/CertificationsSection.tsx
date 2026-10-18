import React from 'react';
import { Award, CheckCircle } from 'lucide-react';
import { certificationsData } from '../data/certifications';

export const CertificationsSection: React.FC = () => {
  return (
    <section id="certifications" className="py-24 scroll-mt-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#151520] border border-white/[0.08] text-xs font-mono text-[#8B5CF6]">
            <Award className="w-3.5 h-3.5" />
            <span>CREDENTIALS & COURSES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white tracking-tight">
            Certifications
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] mx-auto rounded-full" />
          <p className="text-sm sm:text-base text-zinc-400 pt-2">
            Professional certifications and specialized coursework completed across deep learning, generative AI, cloud databases, and web engineering.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificationsData.map((cert, idx) => (
            <div
              key={idx}
              className="group bg-[#151520] hover:bg-[#181827] border border-white/[0.08] hover:border-[#8B5CF6]/50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#8B5CF6]/5 flex flex-col justify-between"
            >
              <div>
                {/* Header Icon & Domain */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#11111A] border border-white/[0.08] group-hover:border-[#8B5CF6]/40 flex items-center justify-center transition-colors">
                    <Award className="w-5 h-5 text-[#8B5CF6] group-hover:text-[#22D3EE] transition-colors" />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 bg-[#11111A] px-2.5 py-1 rounded border border-white/[0.04]">
                    {cert.category}
                  </span>
                </div>

                {/* Certificate Title */}
                <h3 className="text-base font-heading font-bold text-white group-hover:text-zinc-100 transition-colors mb-2 leading-snug">
                  {cert.title}
                </h3>

                {/* Issuer */}
                <p className="text-xs font-mono text-[#22D3EE] font-medium">
                  {cert.issuer}
                </p>
              </div>

              {/* Verified Status */}
              <div className="mt-6 pt-3 border-t border-white/[0.05] flex items-center justify-between text-[11px] font-mono text-zinc-400">
                <span className="flex items-center space-x-1.5 text-emerald-400">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Completed Course</span>
                </span>
                <span className="text-zinc-600">Verified</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
