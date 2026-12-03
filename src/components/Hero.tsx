import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';

const HERO_IMAGE = '/src/assets/images/hero_ai_workspace_1796298284149.jpg';

const MARQUEE_TOPICS = [
  'AI Engineering',
  'Multi-Agent Systems',
  'OpenAI Agents SDK',
  'Model Context Protocol',
  'Retrieval-Augmented Generation',
  'Prompt Engineering',
  'FastAPI & Python',
  'React & Next.js',
  'TypeScript',
  'Google Gemini & Claude',
];

export function Hero() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section
      id="top"
      className="border-b border-indigo-100 bg-gradient-to-br from-[#EEF2FF] via-[#F0F9FF] to-[#ECFDF5]"
    >
      <div className="mx-auto max-w-[1440px] px-4 pt-8 pb-10 sm:px-8 sm:pt-12 sm:pb-14 lg:px-12 lg:pt-16 lg:pb-18">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-600">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#4F46E5]">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0EA5E9]" aria-hidden="true" />
                  {PERSONAL_INFO.location}
                </span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="font-medium text-teal-800">
                  Open to AI Engineering &amp; Full Stack Roles
                </span>
              </div>

              <h1
                className="mt-4 font-display text-[1.95rem] font-bold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-[clamp(2.5rem,4.1vw,3.85rem)]"
                style={{ textWrap: 'balance' }}
              >
                {PERSONAL_INFO.fullName}
              </h1>

              <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold leading-relaxed sm:text-base lg:text-[17px]">
                {PERSONAL_INFO.roles.map((role, index) => (
                  <span key={role} className="inline-flex items-center">
                    <span
                      className={
                        index % 3 === 0
                          ? 'text-[#4F46E5]'
                          : index % 3 === 1
                            ? 'text-[#0284C7]'
                            : 'text-[#059669]'
                      }
                    >
                      {role}
                    </span>
                    {index < PERSONAL_INFO.roles.length - 1 && (
                      <span aria-hidden="true" className="ml-2 text-slate-300 font-normal">
                        |
                      </span>
                    )}
                  </span>
                ))}
              </p>

              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-base lg:text-[17px]">
                Building AI-powered applications, intelligent automation workflows, RAG solutions,
                and modern full-stack web products with precision engineering and practical
                real-world focus.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 pt-2 sm:gap-3.5">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#4F46E5] to-[#0284C7] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity duration-150 hover:opacity-95 sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-indigo-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 transition-colors duration-150 hover:border-[#4F46E5] hover:text-[#4F46E5] sm:flex-initial focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4 text-indigo-500" aria-hidden="true" />
              </a>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-sky-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 transition-colors duration-150 hover:border-[#0284C7] hover:text-[#0284C7] sm:flex-initial focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4 text-sky-500" aria-hidden="true" />
              </a>

              <a
                href={PERSONAL_INFO.existingPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 px-2 py-2 text-sm font-medium text-teal-800 underline decoration-teal-300 underline-offset-4 transition-colors duration-150 hover:text-teal-950 hover:decoration-teal-700 sm:w-auto sm:justify-start"
              >
                <span>Previous Portfolio</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right Editorial Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="h-[240px] overflow-hidden rounded-2xl border border-indigo-200/80 bg-white shadow-sm sm:h-[340px] lg:h-full lg:min-h-[410px]">
              {!heroImgFailed ? (
                <img
                  src={HERO_IMAGE}
                  alt="Minimalist AI engineering workstation in natural daylight"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-indigo-100 via-sky-50 to-emerald-100 p-8">
                  <span className="font-mono-tabular text-xs font-medium text-indigo-700">
                    {PERSONAL_INFO.location}
                  </span>
                  <div>
                    <p className="font-display text-2xl font-bold text-slate-950">
                      AI Systems &amp; Full Stack Engineering
                    </p>
                    <p className="mt-2 text-sm text-slate-700">
                      Intelligent Agents · Automation · Modern Web Applications
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Full-Width Key Focus Strip Below Split */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-indigo-200/80 bg-white/90 px-5 py-4">
            <p className="text-xs font-semibold text-[#4F46E5]">Primary Focus</p>
            <p className="mt-1 font-display text-base font-semibold text-slate-950">
              AI Agents &amp; Automation
            </p>
          </div>
          <div className="rounded-xl border border-sky-200/80 bg-white/90 px-5 py-4">
            <p className="text-xs font-semibold text-[#0284C7]">Core Stack</p>
            <p className="mt-1 font-display text-base font-semibold text-slate-950">
              Python · FastAPI · React · Next.js
            </p>
          </div>
          <div className="rounded-xl border border-emerald-200/80 bg-white/90 px-5 py-4">
            <p className="text-xs font-semibold text-[#059669]">Community</p>
            <p className="mt-1 font-display text-base font-semibold text-slate-950">
              Google Developer Community
            </p>
          </div>
          <div className="rounded-xl border border-amber-200/80 bg-white/90 px-5 py-4">
            <p className="text-xs font-semibold text-[#D97706]">Portfolio Works</p>
            <p className="mt-1 font-display text-base font-semibold text-slate-950 font-mono-tabular">
              10 Shipped Projects
            </p>
          </div>
        </div>
      </div>

      {/* Vibrant Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="overflow-hidden bg-gradient-to-r from-[#312E81] via-[#0369A1] to-[#047857] py-3 text-xs font-medium text-white/95"
      >
        <div className="animate-marquee">
          {[...MARQUEE_TOPICS, ...MARQUEE_TOPICS].map((topic, idx) => (
            <span key={`${topic}-${idx}`} className="inline-flex items-center whitespace-nowrap">
              <span className="px-4">{topic}</span>
              <span className="text-white/40">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
