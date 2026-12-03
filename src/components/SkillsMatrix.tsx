import { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

type SkillFilter = 'all' | 'ai' | 'backend' | 'frontend';

const FILTER_TABS: { id: SkillFilter; label: string }[] = [
  { id: 'all', label: 'All Domains (10)' },
  { id: 'ai', label: 'AI, LLMs & Agents' },
  { id: 'backend', label: 'Backend, Data & Cloud' },
  { id: 'frontend', label: 'Languages, Frontend & Tools' },
];

const CATEGORY_THEMES: Record<
  string,
  { card: string; divider: string; index: string; accent: string }
> = {
  'ai-llms': {
    card: 'border-indigo-200/80 bg-gradient-to-b from-indigo-50/70 to-white',
    divider: 'border-indigo-100',
    index: 'text-indigo-600',
    accent: 'text-indigo-950',
  },
  'ai-agents': {
    card: 'border-violet-200/80 bg-gradient-to-b from-violet-50/70 to-white',
    divider: 'border-violet-100',
    index: 'text-violet-600',
    accent: 'text-violet-950',
  },
  'ai-engineering': {
    card: 'border-sky-200/80 bg-gradient-to-b from-sky-50/70 to-white',
    divider: 'border-sky-100',
    index: 'text-sky-600',
    accent: 'text-sky-950',
  },
  'rag-vectors': {
    card: 'border-teal-200/80 bg-gradient-to-b from-teal-50/70 to-white',
    divider: 'border-teal-100',
    index: 'text-teal-600',
    accent: 'text-teal-950',
  },
  languages: {
    card: 'border-emerald-200/80 bg-gradient-to-b from-emerald-50/70 to-white',
    divider: 'border-emerald-100',
    index: 'text-emerald-600',
    accent: 'text-emerald-950',
  },
  backend: {
    card: 'border-blue-200/80 bg-gradient-to-b from-blue-50/70 to-white',
    divider: 'border-blue-100',
    index: 'text-blue-600',
    accent: 'text-blue-950',
  },
  frontend: {
    card: 'border-rose-200/80 bg-gradient-to-b from-rose-50/70 to-white',
    divider: 'border-rose-100',
    index: 'text-rose-600',
    accent: 'text-rose-950',
  },
  databases: {
    card: 'border-amber-200/80 bg-gradient-to-b from-amber-50/70 to-white',
    divider: 'border-amber-100',
    index: 'text-amber-600',
    accent: 'text-amber-950',
  },
  'cloud-devops': {
    card: 'border-cyan-200/80 bg-gradient-to-b from-cyan-50/70 to-white',
    divider: 'border-cyan-100',
    index: 'text-cyan-600',
    accent: 'text-cyan-950',
  },
  tools: {
    card: 'border-fuchsia-200/80 bg-gradient-to-b from-fuchsia-50/70 to-white',
    divider: 'border-fuchsia-100',
    index: 'text-fuchsia-600',
    accent: 'text-fuchsia-950',
  },
};

export function SkillsMatrix() {
  const [activeGroup, setActiveGroup] = useState<SkillFilter>('all');

  const visibleCategories =
    activeGroup === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.group === activeGroup);

  return (
    <section
      id="skills"
      className="border-b border-indigo-100 bg-gradient-to-b from-[#F8FAFC] via-[#F0F9FF]/40 to-[#EEF2FF]/40 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-indigo-100 pb-7 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#0284C7]">
              03. Technical Capabilities
            </p>
            <h2
              className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Technical Skills &amp; Architecture Stack
            </h2>
          </div>

          {/* Responsive interactive segmented filter control */}
          <div
            role="tablist"
            aria-label="Filter technical skills by domain"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-indigo-200/80 bg-white p-1.5"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeGroup === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveGroup(tab.id)}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] ${
                    active
                      ? 'bg-gradient-to-r from-[#4F46E5] to-[#0284C7] text-white'
                      : 'text-slate-600 hover:bg-indigo-50 hover:text-slate-950'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Colorful domain-coded architectural skill grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {visibleCategories.map((category, index) => {
            const theme = CATEGORY_THEMES[category.id] || CATEGORY_THEMES['ai-llms'];
            return (
              <div
                key={category.id}
                className={`flex flex-col justify-between rounded-2xl border p-6 shadow-xs transition-shadow duration-150 hover:shadow-md ${theme.card}`}
              >
                <div>
                  <div
                    className={`flex items-baseline justify-between gap-4 border-b pb-3 ${theme.divider}`}
                  >
                    <h3 className={`font-display text-lg font-bold ${theme.accent}`}>
                      {category.title}
                    </h3>
                    <span className={`font-mono-tabular text-xs font-semibold ${theme.index}`}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm text-slate-700">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-center justify-between border-b border-slate-100/80 py-1.5 last:border-b-0"
                      >
                        <span className="font-medium text-slate-900">{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
