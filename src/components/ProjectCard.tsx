import React from 'react';
import { Network, SearchCode, BarChart3, Car, ExternalLink, Sparkles } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import type { Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Network':
        return <Network className="w-5 h-5 text-[#8B5CF6]" />;
      case 'SearchCode':
        return <SearchCode className="w-5 h-5 text-[#22D3EE]" />;
      case 'BarChart3':
        return <BarChart3 className="w-5 h-5 text-emerald-400" />;
      case 'Car':
        return <Car className="w-5 h-5 text-amber-400" />;
      default:
        return <Network className="w-5 h-5 text-[#8B5CF6]" />;
    }
  };

  return (
    <div
      className={`group relative rounded-2xl p-7 transition-all duration-300 flex flex-col justify-between ${
        project.isHighPriority
          ? 'bg-[#151520] border-2 border-[#8B5CF6]/30 hover:border-[#8B5CF6]/70 shadow-lg shadow-[#8B5CF6]/5 hover:shadow-2xl hover:shadow-[#8B5CF6]/15 hover:-translate-y-1'
          : 'bg-[#151520] border border-white/[0.08] hover:border-white/20 hover:shadow-xl hover:shadow-black/40 hover:-translate-y-1'
      }`}
    >
      {/* Top Tag & Category */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center space-x-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#11111A] border border-white/[0.08] group-hover:border-[#8B5CF6]/40 flex items-center justify-center transition-colors">
              {renderIcon(project.icon)}
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#22D3EE] font-medium block">
                {project.category}
              </span>
              {project.isFeatured && (
                <span className="inline-flex items-center space-x-1 text-[10px] font-mono text-[#8B5CF6]">
                  <Sparkles className="w-3 h-3" />
                  <span>Featured Project</span>
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl font-heading font-bold text-white group-hover:text-[#22D3EE] transition-colors mb-3 leading-snug">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-zinc-400 leading-relaxed mb-6 font-normal">
          {project.description}
        </p>

        {/* Technology Badges */}
        <div className="flex flex-wrap gap-1.5 mb-8">
          {project.technologies.map((tech, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#11111A] text-zinc-300 border border-white/[0.06] group-hover:border-white/10 transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Card Action / GitHub Button */}
      <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-[#11111A] hover:bg-[#1E1E2C] text-zinc-200 hover:text-white border border-white/[0.1] hover:border-[#8B5CF6]/60 text-xs font-semibold tracking-wide transition-all duration-200 group/btn shadow-sm"
          aria-label={`View ${project.title} repository on GitHub`}
        >
          <GithubIcon className="w-4 h-4 text-[#8B5CF6] group-hover/btn:rotate-12 transition-transform" />
          <span>View on GitHub</span>
          <ExternalLink className="w-3 h-3 text-zinc-500 group-hover/btn:text-white transition-colors" />
        </a>

        <span className="text-[11px] font-mono text-zinc-500">
          Open Source
        </span>
      </div>
    </div>
  );
};
