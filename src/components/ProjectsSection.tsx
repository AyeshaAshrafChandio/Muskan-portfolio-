import { useEffect, useState } from 'react';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

type ProjectFilter = 'all' | ProjectCategory;

const PROJECT_FILTERS: { id: ProjectFilter; label: string }[] = [
  { id: 'all', label: 'All Projects (10)' },
  { id: 'ai', label: 'AI & Agents' },
  { id: 'fullstack', label: 'Full Stack & Productivity' },
  { id: 'web', label: 'Web & Interactive' },
];

const CARD_ACCENTS: Record<ProjectCategory, { kicker: string; border: string; button: string }> = {
  ai: {
    kicker: 'text-[#4F46E5]',
    border: 'border-indigo-200/80 hover:border-[#4F46E5]',
    button: 'bg-[#4F46E5] hover:bg-[#4338CA]',
  },
  fullstack: {
    kicker: 'text-[#059669]',
    border: 'border-emerald-200/80 hover:border-[#059669]',
    button: 'bg-[#059669] hover:bg-[#047857]',
  },
  web: {
    kicker: 'text-[#0284C7]',
    border: 'border-sky-200/80 hover:border-[#0284C7]',
    button: 'bg-[#0284C7] hover:bg-[#0369A1]',
  },
};

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const regularProjects = PROJECTS.filter((p) => !p.featured);
  const filteredProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const archiveProjects = filter === 'all' ? regularProjects : filteredProjects;

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="border-b border-indigo-100 bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#059669]">
            04. Selected Works
          </p>
          <h2
            className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Projects &amp; Deployed Applications
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            A curated portfolio spanning AI agent automation, full-stack web platforms,
            educational robotics research, and interactive applications.
          </p>
        </div>

        {/* Special Visual Prominence: Featured Spotlight for EcoTrack & Rescue Student Project */}
        <div className="mt-8 rounded-2xl border border-indigo-200/70 bg-gradient-to-br from-emerald-50/60 via-sky-50/50 to-indigo-50/60 p-4 sm:mt-10 sm:p-8">
          <div className="flex flex-col justify-between gap-2 border-b border-slate-200/80 pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#4F46E5]">
                Spotlight Implementations
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-slate-950 sm:text-2xl">
                EcoTrack &amp; Rescue Student Project
              </h3>
            </div>
            <p className="text-xs text-slate-600 sm:text-sm">
              Flagship web applications deployed with live interactive access
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            {featuredProjects.map((project, idx) => {
              const isEco = idx === 0;
              return (
                <article
                  key={project.id}
                  className={`group flex flex-col overflow-hidden rounded-2xl border bg-white shadow-xs transition-all duration-150 hover:shadow-md ${
                    isEco
                      ? 'border-emerald-200 hover:border-emerald-400'
                      : 'border-sky-200 hover:border-sky-400'
                  }`}
                >
                  <ProjectVisual project={project} aspectClass="aspect-[16/9]" />

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-7">
                    <div>
                      <p
                        className={`text-xs font-semibold ${
                          isEco ? 'text-[#059669]' : 'text-[#0284C7]'
                        }`}
                      >
                        {project.categoryLabel}
                      </p>
                      <h4 className="mt-2 font-display text-xl font-bold text-slate-950 sm:text-2xl">
                        {project.title}
                      </h4>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                        {project.shortDescription}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 sm:flex-initial whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] ${
                            isEco
                              ? 'bg-[#059669] hover:bg-[#047857]'
                              : 'bg-[#0284C7] hover:bg-[#0369A1]'
                          }`}
                        >
                          <span>Open Live Demo</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors duration-150 hover:border-slate-900 hover:text-slate-950 sm:flex-initial whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
                      >
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Project Overview</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Complete Project Archive Header & Filter */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-b border-indigo-100 pb-6 sm:mt-14 lg:flex-row lg:items-center">
          <h3 className="font-display text-xl font-bold text-slate-950">
            {filter === 'all' ? 'More Projects & Systems' : 'Filtered Projects'}
          </h3>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-indigo-200/80 bg-indigo-50/40 p-1.5"
          >
            {PROJECT_FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] ${
                    active
                      ? 'bg-gradient-to-r from-[#4F46E5] to-[#0284C7] text-white'
                      : 'text-slate-600 hover:bg-white hover:text-slate-950'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {archiveProjects.map((project) => {
            const accent = CARD_ACCENTS[project.category];
            return (
              <article
                key={project.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border bg-white shadow-xs transition-all duration-150 hover:shadow-md ${accent.border}`}
              >
                <ProjectVisual project={project} aspectClass="aspect-[4/3]" />

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <p className={`text-xs font-semibold ${accent.kicker}`}>
                      {project.categoryLabel}
                    </p>
                    <h4 className="mt-1.5 font-display text-xl font-bold text-slate-950">
                      {project.title}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {project.shortDescription}
                    </p>

                    {project.verifiedStack && project.verifiedStack.length > 0 && (
                      <p className="mt-4 text-xs font-medium text-slate-500">
                        {project.verifiedStack.join(' · ')}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] ${accent.button}`}
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors duration-150 hover:border-slate-900 hover:text-slate-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
                    >
                      <span>Details</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Project Detail Lightbox / Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-indigo-200 bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-3 right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white/95 text-slate-900 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
            >
              <X className="h-5 w-5" />
            </button>

            <ProjectVisual project={selectedProject} aspectClass="aspect-[16/9]" />

            <div className="p-5 sm:p-8">
              <p className="text-xs font-semibold text-[#4F46E5]">
                {selectedProject.categoryLabel}
              </p>
              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl font-bold text-slate-950 sm:text-3xl"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                {selectedProject.shortDescription}
              </p>

              {selectedProject.highlights.length > 0 && (
                <div className="mt-6 border-t border-slate-200 pt-5">
                  <p className="text-xs font-semibold text-slate-500">Key Highlights</p>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700">
                    {selectedProject.highlights.map((highlight, idx) => (
                      <li key={highlight} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="font-mono-tabular pt-0.5 text-xs font-semibold text-[#4F46E5]"
                        >
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedProject.verifiedStack && selectedProject.verifiedStack.length > 0 && (
                <div className="mt-6 border-t border-slate-200 pt-5">
                  <p className="text-xs font-medium text-slate-500">Verified Technologies</p>
                  <p className="mt-1.5 text-sm font-semibold text-slate-900">
                    {selectedProject.verifiedStack.join(' · ')}
                  </p>
                </div>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
                {selectedProject.liveUrl ? (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-r from-[#4F46E5] to-[#0284C7] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-95"
                  >
                    <span>Open Live Demo</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-sm text-slate-500">
                    Architecture &amp; workflow automation implementation
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-800 hover:border-slate-950"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
