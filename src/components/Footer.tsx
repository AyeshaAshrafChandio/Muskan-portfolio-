import { PERSONAL_INFO } from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-indigo-900/40 bg-[#0F172A] py-10 text-slate-300">
      <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-6 px-4 sm:px-8 md:flex-row md:items-center lg:px-12">
        <div>
          <p className="font-display text-base font-bold text-white">
            {PERSONAL_INFO.fullName}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {PERSONAL_INFO.location} · © {year}
          </p>
        </div>

        <nav
          aria-label="Footer links"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-300"
        >
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="transition-colors hover:text-sky-300"
          >
            Email
          </a>
          <a
            href={PERSONAL_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-emerald-300"
          >
            WhatsApp
          </a>
          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-indigo-300"
          >
            GitHub
          </a>
          <a
            href={PERSONAL_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-sky-300"
          >
            LinkedIn
          </a>
          <a
            href={PERSONAL_INFO.existingPortfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-teal-300"
          >
            Previous Portfolio
          </a>
        </nav>
      </div>
    </footer>
  );
}
