import React from 'react';
import { FolderGit2 } from 'lucide-react';
import { projectsData } from '../data/projects';
import { ProjectCard } from './ProjectCard';

export const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="py-24 scroll-mt-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#151520] border border-white/[0.08] text-xs font-mono text-[#8B5CF6]">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>PORTFOLIO SHOWCASE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white tracking-tight">
            Featured Projects
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] mx-auto rounded-full" />
          <p className="text-sm sm:text-base text-zinc-400 pt-2">
            Engineered systems focusing on agentic architectures, persistent memory agents, data intelligence, and full-stack software.
          </p>
        </div>

        {/* Featured Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Bottom Note */}
        <div className="mt-12 text-center">
          <p className="text-xs font-mono text-zinc-500">
            All code repositories are open source and available for review on{' '}
            <a
              href="https://github.com/prem290"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#22D3EE] hover:underline"
            >
              GitHub @prem290
            </a>
          </p>
        </div>

      </div>
    </section>
  );
};
