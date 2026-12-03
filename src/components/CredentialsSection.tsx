import { Award, GraduationCap, Users } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  HACKATHONS_AND_COMMUNITIES,
} from '../data/portfolioData';

export function CredentialsSection() {
  return (
    <section
      id="credentials"
      className="border-b border-indigo-100 bg-gradient-to-b from-[#F8FAFC] via-[#EEF2FF]/45 to-[#ECFDF5]/40 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#7C3AED]">
            05. Background &amp; Credentials
          </p>
          <h2
            className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Education, Certifications &amp; Community Involvement
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 md:grid-cols-2 lg:grid-cols-3">
          {/* Education — Amber accent */}
          <div className="flex flex-col justify-between rounded-2xl border border-amber-200/80 bg-gradient-to-b from-amber-50/70 to-white p-6 shadow-xs sm:p-8">
            <div>
              <div className="flex items-center justify-between border-b border-amber-100 pb-4">
                <h3 className="font-display text-xl font-bold text-slate-950">Education</h3>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold text-amber-700">Qualification</p>
                <p className="mt-1 font-display text-lg font-bold text-slate-950">
                  {EDUCATION.qualification}
                </p>

                <p className="mt-5 text-xs font-semibold text-amber-700">Institution</p>
                <p className="mt-1 text-base font-medium text-slate-800">
                  {EDUCATION.institution}
                </p>
              </div>
            </div>

            <p className="mt-8 border-t border-amber-100 pt-4 text-xs font-medium text-slate-500">
              Karachi, Pakistan
            </p>
          </div>

          {/* Certifications — Indigo accent */}
          <div className="flex flex-col justify-between rounded-2xl border border-indigo-200/80 bg-gradient-to-b from-indigo-50/70 to-white p-6 shadow-xs sm:p-8">
            <div>
              <div className="flex items-center justify-between border-b border-indigo-100 pb-4">
                <h3 className="font-display text-xl font-bold text-slate-950">Certifications</h3>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-[#4F46E5]">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>

              <ul className="mt-6 space-y-5">
                {CERTIFICATIONS.map((cert, index) => (
                  <li
                    key={cert.title}
                    className="border-b border-indigo-100/80 pb-4 last:border-b-0 last:pb-0"
                  >
                    <p className="font-mono-tabular text-xs font-semibold text-[#4F46E5]">
                      {String(index + 1).padStart(2, '0')} · {cert.issuer}
                    </p>
                    <p className="mt-1 text-sm font-semibold leading-snug text-slate-950">
                      {cert.title}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Hackathons & Communities — Teal accent */}
          <div className="flex flex-col justify-between rounded-2xl border border-teal-200/80 bg-gradient-to-b from-teal-50/70 to-white p-6 shadow-xs sm:p-8 md:col-span-2 lg:col-span-1">
            <div>
              <div className="flex items-center justify-between border-b border-teal-100 pb-4">
                <h3 className="font-display text-xl font-bold text-slate-950">
                  Hackathons &amp; Communities
                </h3>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>

              <ul className="mt-6 space-y-4">
                {HACKATHONS_AND_COMMUNITIES.map((item, index) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 border-b border-teal-100/80 pb-3.5 text-sm leading-relaxed text-slate-700 last:border-b-0 last:pb-0"
                  >
                    <span className="font-mono-tabular pt-0.5 text-xs font-semibold text-teal-700">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
