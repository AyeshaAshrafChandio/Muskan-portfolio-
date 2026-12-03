import { useState } from 'react';
import {
  Bot,
  Cpu,
  Gamepad2,
  Ghost,
  Globe,
  Layers,
  ListChecks,
  ShoppingBag,
  ShieldAlert,
  Sprout,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectVisualProps {
  project: ProjectItem;
  aspectClass?: string;
}

const FALLBACK_TITLES: Record<ProjectItem['visualVariant'], string> = {
  ecotrack: 'EcoTrack',
  rescue: 'Rescue Student Project',
  agent: 'AI Personal Agent System',
  robotics: 'Physical AI & Humanoid Robotics',
  portfolio: 'Portfolio Demo Design',
  webflow: 'Webflow Marketplace',
  marketplace: 'Marketplace Architecture',
  tasks: 'Task Management System',
  horror: 'Horror Game',
  gamesage: 'Game Sage',
};

function VectorComposition({ variant }: { variant: ProjectItem['visualVariant'] }) {
  switch (variant) {
    case 'portfolio':
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-100 via-sky-50 to-white p-6">
          <svg
            viewBox="0 0 320 200"
            className="h-full w-full max-w-[280px]"
            aria-hidden="true"
          >
            <rect
              x="16"
              y="18"
              width="288"
              height="164"
              rx="10"
              fill="#FFFFFF"
              stroke="#C7D2FE"
              strokeWidth="1.5"
            />
            <line x1="16" y1="46" x2="304" y2="46" stroke="#E0E7FF" strokeWidth="1.5" />
            <circle cx="34" cy="32" r="4.5" fill="#4F46E5" />
            <circle cx="48" cy="32" r="4.5" fill="#0EA5E9" />
            <circle cx="62" cy="32" r="4.5" fill="#10B981" />
            <rect x="220" y="28" width="64" height="8" rx="2" fill="#4F46E5" />
            <rect x="34" y="66" width="124" height="16" rx="2" fill="#1E1B4B" />
            <rect x="34" y="92" width="104" height="8" rx="2" fill="#6366F1" opacity="0.55" />
            <rect x="34" y="108" width="88" height="8" rx="2" fill="#CBD5E1" />
            <rect
              x="176"
              y="66"
              width="108"
              height="96"
              rx="8"
              fill="#EEF2FF"
              stroke="#A5B4FC"
              strokeWidth="1.5"
            />
            <path
              d="M194 134 L216 102 L238 120 L266 86"
              fill="none"
              stroke="#4F46E5"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case 'webflow':
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-sky-100 via-indigo-50 to-white p-6">
          <svg
            viewBox="0 0 320 200"
            className="h-full w-full max-w-[280px]"
            aria-hidden="true"
          >
            <rect
              x="20"
              y="22"
              width="280"
              height="156"
              rx="10"
              fill="#FFFFFF"
              stroke="#BAE6FD"
              strokeWidth="1.5"
            />
            <rect x="36" y="38" width="90" height="124" rx="6" fill="#0284C7" />
            <path
              d="M58 84 L68 116 L80 90 L92 116 L104 84"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="142" y="38" width="142" height="56" rx="6" fill="#E0F2FE" stroke="#7DD3FC" />
            <rect x="142" y="106" width="66" height="56" rx="6" fill="#EEF2FF" stroke="#C7D2FE" />
            <rect x="218" y="106" width="66" height="56" rx="6" fill="#ECFDF5" stroke="#A7F3D0" />
          </svg>
        </div>
      );
    case 'marketplace':
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 p-6">
          <svg
            viewBox="0 0 320 200"
            className="h-full w-full max-w-[280px]"
            aria-hidden="true"
          >
            <rect
              x="24"
              y="24"
              width="82"
              height="152"
              rx="8"
              fill="#FFFFFF"
              stroke="#FDE68A"
              strokeWidth="1.5"
            />
            <rect x="36" y="38" width="58" height="64" rx="4" fill="#FEF3C7" />
            <rect x="36" y="116" width="58" height="8" rx="2" fill="#0F172A" />
            <rect x="36" y="132" width="40" height="8" rx="2" fill="#F59E0B" />

            <rect
              x="119"
              y="24"
              width="82"
              height="152"
              rx="8"
              fill="#FFFFFF"
              stroke="#EA580C"
              strokeWidth="1.5"
            />
            <rect x="131" y="38" width="58" height="64" rx="4" fill="#FFEDD5" />
            <rect x="131" y="116" width="58" height="8" rx="2" fill="#0F172A" />
            <rect x="131" y="132" width="44" height="8" rx="2" fill="#EA580C" />

            <rect
              x="214"
              y="24"
              width="82"
              height="152"
              rx="8"
              fill="#FFFFFF"
              stroke="#FECDD3"
              strokeWidth="1.5"
            />
            <rect x="226" y="38" width="58" height="64" rx="4" fill="#FFE4E6" />
            <rect x="226" y="116" width="58" height="8" rx="2" fill="#0F172A" />
            <rect x="226" y="132" width="40" height="8" rx="2" fill="#E11D48" />
          </svg>
        </div>
      );
    case 'tasks':
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-6">
          <svg
            viewBox="0 0 320 200"
            className="h-full w-full max-w-[280px]"
            aria-hidden="true"
          >
            <rect
              x="28"
              y="24"
              width="264"
              height="152"
              rx="10"
              fill="#FFFFFF"
              stroke="#99F6E4"
              strokeWidth="1.5"
            />
            <rect x="48" y="46" width="20" height="20" rx="4" fill="#059669" />
            <path
              d="M53 56 L57 60 L64 52"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="82" y="51" width="152" height="10" rx="2" fill="#0F172A" />

            <rect x="48" y="88" width="20" height="20" rx="4" fill="#0EA5E9" />
            <path
              d="M53 98 L57 102 L64 94"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="82" y="93" width="176" height="10" rx="2" fill="#334155" />

            <rect
              x="48"
              y="130"
              width="20"
              height="20"
              rx="4"
              fill="#FEF3C7"
              stroke="#F59E0B"
              strokeWidth="1.5"
            />
            <rect x="82" y="135" width="128" height="10" rx="2" fill="#94A3B8" />
          </svg>
        </div>
      );
    case 'horror':
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1E1B4B] via-[#3B0764] to-[#0F172A] p-6">
          <svg
            viewBox="0 0 320 200"
            className="h-full w-full max-w-[280px]"
            aria-hidden="true"
          >
            <circle cx="160" cy="100" r="64" fill="none" stroke="#7E22CE" strokeWidth="1.5" />
            <circle cx="160" cy="100" r="42" fill="none" stroke="#E11D48" strokeWidth="1.5" />
            <path
              d="M160 22 L160 178 M82 100 L238 100"
              stroke="#4C1D95"
              strokeWidth="1.5"
            />
            <circle cx="160" cy="100" r="15" fill="#F43F5E" />
            <circle cx="160" cy="100" r="5" fill="#0F172A" />
          </svg>
        </div>
      );
    case 'gamesage':
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-violet-100 via-fuchsia-50 to-indigo-100 p-6">
          <svg
            viewBox="0 0 320 200"
            className="h-full w-full max-w-[280px]"
            aria-hidden="true"
          >
            <rect
              x="36"
              y="32"
              width="248"
              height="136"
              rx="14"
              fill="#1E1B4B"
            />
            <rect x="64" y="64" width="60" height="72" rx="6" fill="#312E81" stroke="#4F46E5" />
            <path d="M94 82 V118 M76 100 H112" stroke="#E0E7FF" strokeWidth="4" strokeLinecap="round" />
            <circle cx="204" cy="86" r="10" fill="#10B981" />
            <circle cx="232" cy="104" r="10" fill="#F43F5E" />
            <circle cx="204" cy="122" r="10" fill="#F59E0B" />
            <circle cx="176" cy="104" r="10" fill="#38BDF8" />
          </svg>
        </div>
      );
    default:
      return null;
  }
}

function FallbackIcon({ variant }: { variant: ProjectItem['visualVariant'] }) {
  switch (variant) {
    case 'ecotrack':
      return <Sprout className="h-8 w-8 text-[#059669]" aria-hidden="true" />;
    case 'rescue':
      return <ShieldAlert className="h-8 w-8 text-[#0284C7]" aria-hidden="true" />;
    case 'agent':
      return <Bot className="h-8 w-8 text-[#4F46E5]" aria-hidden="true" />;
    case 'robotics':
      return <Cpu className="h-8 w-8 text-[#7C3AED]" aria-hidden="true" />;
    case 'portfolio':
      return <Layers className="h-8 w-8 text-[#4F46E5]" aria-hidden="true" />;
    case 'webflow':
      return <Globe className="h-8 w-8 text-[#0284C7]" aria-hidden="true" />;
    case 'marketplace':
      return <ShoppingBag className="h-8 w-8 text-[#EA580C]" aria-hidden="true" />;
    case 'tasks':
      return <ListChecks className="h-8 w-8 text-[#059669]" aria-hidden="true" />;
    case 'horror':
      return <Ghost className="h-8 w-8 text-[#E11D48]" aria-hidden="true" />;
    case 'gamesage':
      return <Gamepad2 className="h-8 w-8 text-[#7C3AED]" aria-hidden="true" />;
  }
}

export function ProjectVisual({ project, aspectClass = 'aspect-[4/3]' }: ProjectVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (project.image && !imgError) {
    return (
      <div className={`relative w-full overflow-hidden bg-indigo-50 ${aspectClass}`}>
        <img
          src={project.image}
          alt={`${project.title} showcase visual`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  if (!project.image) {
    return (
      <div className={`relative w-full overflow-hidden bg-indigo-50 ${aspectClass}`}>
        <VectorComposition variant={project.visualVariant} />
      </div>
    );
  }

  return (
    <div
      className={`relative flex w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-indigo-50 via-sky-50 to-emerald-50 p-6 ${aspectClass}`}
    >
      <FallbackIcon variant={project.visualVariant} />
      <span className="font-display text-sm font-semibold text-slate-800">
        {FALLBACK_TITLES[project.visualVariant]}
      </span>
    </div>
  );
}
