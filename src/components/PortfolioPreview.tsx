import React from 'react';
import {ArrowUpRight, Download, Mail} from 'lucide-react';
import {AccentId, BuilderData, PortfolioLayoutId} from '../types/builder';
import {PORTFOLIO_ACCENTS} from '../data/sampleBuilderData';
import {buildStandalonePortfolioHtml} from '../utils/exportPortfolioHtml';

interface PortfolioPreviewProps {
  data: BuilderData;
  onChangeAccent: (accent: AccentId) => void;
  onChangeLayout: (layout: PortfolioLayoutId) => void;
}

function normalizeUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '#';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export const PortfolioPreview: React.FC<PortfolioPreviewProps> = ({
  data,
  onChangeAccent,
  onChangeLayout,
}) => {
  const handleDownloadHtml = () => {
    const html = buildStandalonePortfolioHtml(data);
    const blob = new Blob([html], {type: 'text/html;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const slug = (data.basics.fullName || 'portfolio')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-');
    a.href = url;
    a.download = `${slug}-portfolio.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const name = data.basics.fullName.trim() || 'Your Name';
  const role = data.basics.targetTitle.trim() || 'Professional Title';
  const layout = data.portfolioLayout || 'editorial';

  const contactLinks = (
    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium">
      {data.basics.email ? (
        <a
          href={`mailto:${data.basics.email}`}
          className="inline-flex items-center gap-1.5 text-[var(--accent-text)] hover:underline"
        >
          <Mail className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span>{data.basics.email}</span>
        </a>
      ) : null}
      {data.basics.linkedin ? (
        <a
          href={normalizeUrl(data.basics.linkedin)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[#111113] hover:text-[var(--accent-text)] dark:text-[#F4F4F5]"
        >
          <span>LinkedIn</span>
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
        </a>
      ) : null}
      {data.basics.github ? (
        <a
          href={normalizeUrl(data.basics.github)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[#111113] hover:text-[var(--accent-text)] dark:text-[#F4F4F5]"
        >
          <span>GitHub</span>
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
        </a>
      ) : null}
      {data.basics.website ? (
        <a
          href={normalizeUrl(data.basics.website)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[#111113] hover:text-[var(--accent-text)] dark:text-[#F4F4F5]"
        >
          <span>Website</span>
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
        </a>
      ) : null}
    </div>
  );

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div
            className="flex items-center gap-0.5 rounded-lg border border-[#E4E4E7] bg-white p-1 dark:border-[#242429] dark:bg-[#141418]"
            role="tablist"
            aria-label="Portfolio layout style"
          >
            {(
              [
                {id: 'editorial', label: 'Editorial'},
                {id: 'minimal', label: 'Minimal'},
                {id: 'grid', label: 'Grid'},
              ] as {id: PortfolioLayoutId; label: string}[]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={layout === opt.id}
                onClick={() => onChangeLayout(opt.id)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  layout === opt.id
                    ? 'bg-[#111113] text-white dark:bg-[#F4F4F5] dark:text-[#111113]'
                    : 'text-[#52525B] hover:text-[#111113] dark:text-[#A1A1AA]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            {PORTFOLIO_ACCENTS.map((opt) => {
              const selected = data.portfolioAccent === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeAccent(opt.id)}
                  title={opt.label}
                  aria-label={`Set portfolio accent to ${opt.label}`}
                  className={`h-6 w-6 rounded-full border-2 transition-transform ${
                    selected
                      ? 'scale-110 border-[#111113] dark:border-[#F4F4F5]'
                      : 'border-transparent hover:scale-105'
                  }`}
                  style={{backgroundColor: opt.hex}}
                />
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={handleDownloadHtml}
          className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap rounded-lg bg-[var(--accent)] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
        >
          <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span>Download HTML</span>
        </button>
      </div>

      {/* Live Portfolio Preview */}
      <div className="overflow-hidden rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] text-[#111113] dark:border-[#242429] dark:bg-[#0D0D10] dark:text-[#F4F4F5]">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#E4E4E7] bg-white px-6 py-4 sm:px-8 dark:border-[#242429] dark:bg-[#131317]">
          <span className="font-display text-base font-bold tracking-tight">
            {name}
          </span>
          <div className="flex items-center gap-5 text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]">
            {data.projects.length > 0 ? <span>Projects</span> : null}
            {data.experience.length > 0 ? <span>Experience</span> : null}
            {data.education.length > 0 ? <span>Education</span> : null}
          </div>
        </div>

        {/* Hero adapts to selected layout */}
        {layout === 'editorial' ? (
          <div className="grid grid-cols-1 items-center gap-8 border-b border-[#E4E4E7] px-6 py-10 sm:grid-cols-12 sm:px-8 sm:py-12 dark:border-[#242429]">
            <div className={data.basics.photoUrl ? 'sm:col-span-8' : 'sm:col-span-12'}>
              <p className="text-sm font-medium text-[#52525B] dark:text-[#A1A1AA]">
                {role}
                {data.basics.location ? ` · ${data.basics.location}` : ''}
              </p>
              <h2 className="font-display mt-2.5 text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
                {name}
              </h2>
              {data.basics.summary.trim() ? (
                <p className="mt-4 max-w-[58ch] text-[15px] leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {data.basics.summary.trim()}
                </p>
              ) : null}
              {contactLinks}
            </div>
            {data.basics.photoUrl ? (
              <div className="sm:col-span-4">
                <img
                  src={data.basics.photoUrl}
                  alt={`Portrait of ${name}`}
                  className="aspect-[4/5] w-full rounded-xl border border-[#E4E4E7] object-cover object-top dark:border-[#2A2A31]"
                />
              </div>
            ) : null}
          </div>
        ) : (
          <div
            className={`border-b border-[#E4E4E7] px-6 py-10 sm:px-8 sm:py-12 dark:border-[#242429] ${
              layout === 'minimal' ? 'mx-auto max-w-2xl' : ''
            }`}
          >
            <div className="flex flex-wrap items-center gap-4">
              {data.basics.photoUrl ? (
                <img
                  src={data.basics.photoUrl}
                  alt={`Portrait of ${name}`}
                  className="h-16 w-16 rounded-full border border-[#E4E4E7] object-cover object-top dark:border-[#2A2A31]"
                />
              ) : null}
              <div>
                <p className="text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]">
                  {role}
                  {data.basics.location ? ` · ${data.basics.location}` : ''}
                </p>
                <h2 className="font-display mt-1 text-3xl font-bold tracking-[-0.03em]">
                  {name}
                </h2>
              </div>
            </div>
            {data.basics.summary.trim() ? (
              <p
                className={`mt-4 max-w-[62ch] leading-relaxed text-[#52525B] dark:text-[#A1A1AA] ${
                  layout === 'minimal'
                    ? 'font-serif-editorial text-lg'
                    : 'text-[15px]'
                }`}
              >
                {data.basics.summary.trim()}
              </p>
            ) : null}
            {contactLinks}
          </div>
        )}

        {/* Projects */}
        {data.projects.length > 0 ? (
          <div
            className={`border-b border-[#E4E4E7] px-6 py-9 sm:px-8 dark:border-[#242429] ${
              layout === 'minimal' ? 'mx-auto max-w-2xl' : ''
            }`}
          >
            <h3 className="font-display text-xl font-bold tracking-tight">
              Selected Projects
            </h3>
            <div
              className={`mt-5 ${
                layout === 'minimal'
                  ? 'divide-y divide-[#E4E4E7] dark:divide-[#242429]'
                  : 'grid grid-cols-1 gap-4 sm:grid-cols-2'
              }`}
            >
              {data.projects.map((proj) =>
                layout === 'minimal' ? (
                  <article key={proj.id} className="py-5 first:pt-1 last:pb-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <h4 className="font-display text-base font-semibold">
                        {proj.title || 'Untitled Project'}
                      </h4>
                      <span className="tabular-nums text-xs text-[#71717A] dark:text-[#A1A1AA]">
                        {proj.year}
                      </span>
                    </div>
                    {proj.summary ? (
                      <p className="mt-1.5 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                        {proj.summary}
                      </p>
                    ) : null}
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#71717A] dark:text-[#A1A1AA]">
                      {proj.tools ? <span>{proj.tools}</span> : null}
                      {proj.url ? (
                        <a
                          href={normalizeUrl(proj.url)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[var(--accent-text)] hover:underline"
                        >
                          View project
                        </a>
                      ) : null}
                    </div>
                  </article>
                ) : (
                  <article
                    key={proj.id}
                    className="flex flex-col overflow-hidden rounded-xl border border-[#E4E4E7] bg-white dark:border-[#242429] dark:bg-[#131317]"
                  >
                    {proj.imageUrl ? (
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#ECECEE] dark:bg-[#1B1B1F]">
                        <img
                          src={proj.imageUrl}
                          alt={proj.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ) : null}
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
                        <span className="tabular-nums">{proj.year}</span>
                        {proj.role ? ` · ${proj.role}` : ''}
                      </p>
                      <h4 className="font-display mt-1.5 text-base font-semibold tracking-tight">
                        {proj.title || 'Untitled Project'}
                      </h4>
                      {proj.summary ? (
                        <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                          {proj.summary}
                        </p>
                      ) : null}
                      {proj.tools ? (
                        <p className="mt-3 text-xs text-[#71717A] dark:text-[#A1A1AA]">
                          {proj.tools}
                        </p>
                      ) : null}
                      {proj.url ? (
                        <a
                          href={normalizeUrl(proj.url)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-semibold text-[var(--accent-text)] hover:underline"
                        >
                          <span>View project</span>
                          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                        </a>
                      ) : null}
                    </div>
                  </article>
                ),
              )}
            </div>
          </div>
        ) : null}

        {/* Experience */}
        {data.experience.length > 0 ? (
          <div
            className={`border-b border-[#E4E4E7] px-6 py-9 sm:px-8 dark:border-[#242429] ${
              layout === 'minimal' ? 'mx-auto max-w-2xl' : ''
            }`}
          >
            <h3 className="font-display text-xl font-bold tracking-tight">
              Experience
            </h3>
            <div className="mt-4 divide-y divide-[#E4E4E7] dark:divide-[#242429]">
              {data.experience.map((exp) => (
                <div key={exp.id} className="py-5 first:pt-2 last:pb-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h4 className="font-display text-base font-semibold">
                        {exp.role || 'Role'}
                      </h4>
                      <p className="text-xs text-[#52525B] dark:text-[#A1A1AA]">
                        {exp.company}
                        {exp.location ? ` · ${exp.location}` : ''}
                      </p>
                    </div>
                    <span className="tabular-nums text-xs text-[#71717A] dark:text-[#A1A1AA]">
                      {[exp.startDate, exp.endDate].filter(Boolean).join(' – ')}
                    </span>
                  </div>
                  {exp.bullets.filter((b) => b.trim()).length > 0 ? (
                    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[#52525B] dark:text-[#A1A1AA]">
                      {exp.bullets
                        .filter((b) => b.trim())
                        .map((bullet, i) => (
                          <li key={`${exp.id}-pb-${i}`}>{bullet.trim()}</li>
                        ))}
                    </ul>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* Skills & Education */}
        <div
          className={`grid grid-cols-1 gap-8 px-6 py-9 sm:px-8 ${
            layout === 'minimal' ? 'mx-auto max-w-2xl' : 'sm:grid-cols-2'
          }`}
        >
          {data.skills.length > 0 ? (
            <div>
              <h3 className="font-display text-lg font-bold tracking-tight">
                Skills
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                {data.skills.join(' · ')}
              </p>
            </div>
          ) : null}

          {data.education.length > 0 ? (
            <div>
              <h3 className="font-display text-lg font-bold tracking-tight">
                Education
              </h3>
              <div className="mt-3 space-y-3">
                {data.education.map((edu) => (
                  <div key={edu.id}>
                    <p className="text-sm font-semibold">
                      {edu.degree || 'Degree'}
                    </p>
                    <p className="text-xs text-[#52525B] dark:text-[#A1A1AA]">
                      {edu.institution}
                      {edu.year ? ` · ${edu.year}` : ''}
                    </p>
                    {edu.details ? (
                      <p className="mt-0.5 text-xs text-[#71717A] dark:text-[#A1A1AA]">
                        {edu.details}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
