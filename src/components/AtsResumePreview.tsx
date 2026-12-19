import React, {useState} from 'react';
import {Check, Copy, Download, Printer} from 'lucide-react';
import {BuilderData, ResumeDensityId} from '../types/builder';
import {extractResumeText} from '../utils/atsAnalyzer';

interface AtsResumePreviewProps {
  data: BuilderData;
  onChangeFont: (font: 'sans' | 'serif') => void;
  onChangeDensity: (density: ResumeDensityId) => void;
  onPrintPdf: () => void;
}

const DENSITY_CLASSES: Record<
  ResumeDensityId,
  {sheet: string; wrapper: string; header: string; list: string}
> = {
  compact: {
    sheet: 'p-6 sm:p-8',
    wrapper: 'space-y-3 text-[12px] leading-[1.38]',
    header: 'pb-2.5',
    list: 'mt-1 space-y-0.5',
  },
  standard: {
    sheet: 'p-8 sm:p-11',
    wrapper: 'space-y-4.5 text-[13.5px] leading-[1.48]',
    header: 'pb-3.5',
    list: 'mt-1.5 space-y-1',
  },
  comfortable: {
    sheet: 'p-9 sm:p-12',
    wrapper: 'space-y-6 text-[14px] leading-[1.58]',
    header: 'pb-4',
    list: 'mt-2 space-y-1.5',
  },
};

export const AtsResumePreview: React.FC<AtsResumePreviewProps> = ({
  data,
  onChangeFont,
  onChangeDensity,
  onPrintPdf,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyPlainText = async () => {
    const text = extractResumeText(data);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadTxt = () => {
    const text = extractResumeText(data);
    const blob = new Blob([text], {type: 'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const slug = (data.basics.fullName || 'resume')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-');
    a.href = url;
    a.download = `${slug}-ats-resume.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const contactItems = [
    data.basics.email,
    data.basics.phone,
    data.basics.location,
    data.basics.linkedin,
    data.basics.github,
    data.basics.website,
  ].filter((item) => item && item.trim());

  const hasContent =
    Boolean(data.basics.fullName.trim()) ||
    Boolean(data.basics.summary.trim()) ||
    data.experience.length > 0 ||
    data.projects.length > 0 ||
    data.skills.length > 0 ||
    data.education.length > 0;

  const dc = DENSITY_CLASSES[data.resumeDensity] || DENSITY_CLASSES.standard;

  const renderSection = (sectionId: string) => {
    if (sectionId === 'summary' && data.basics.summary.trim()) {
      return (
        <section key="summary">
          <h2 className="border-b border-[#D4D4D8] pb-1 text-[11.5px] font-bold tracking-[0.06em] text-[#09090B] uppercase">
            Summary
          </h2>
          <p className="mt-2 text-[#27272A]">{data.basics.summary.trim()}</p>
        </section>
      );
    }

    if (sectionId === 'skills' && data.skills.length > 0) {
      return (
        <section key="skills">
          <h2 className="border-b border-[#D4D4D8] pb-1 text-[11.5px] font-bold tracking-[0.06em] text-[#09090B] uppercase">
            Skills
          </h2>
          <p className="mt-2 text-[#27272A]">{data.skills.join(', ')}</p>
        </section>
      );
    }

    if (sectionId === 'experience' && data.experience.length > 0) {
      return (
        <section key="experience">
          <h2 className="border-b border-[#D4D4D8] pb-1 text-[11.5px] font-bold tracking-[0.06em] text-[#09090B] uppercase">
            Experience
          </h2>
          <div className="mt-2 space-y-3">
            {data.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-bold text-[#09090B]">
                    {exp.role || 'Role Title'}
                    {exp.company ? (
                      <span className="font-normal text-[#3F3F46]">
                        {' '}
                        — {exp.company}
                      </span>
                    ) : null}
                  </h3>
                  <span className="tabular-nums text-[0.9em] text-[#3F3F46]">
                    {[exp.startDate, exp.endDate].filter(Boolean).join(' – ')}
                  </span>
                </div>
                {exp.location ? (
                  <p className="text-[0.88em] text-[#52525B]">{exp.location}</p>
                ) : null}
                {exp.bullets.filter((b) => b.trim()).length > 0 ? (
                  <ul className={`list-disc pl-5 text-[#27272A] ${dc.list}`}>
                    {exp.bullets
                      .filter((b) => b.trim())
                      .map((bullet, i) => (
                        <li key={`${exp.id}-${i}`}>{bullet.trim()}</li>
                      ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (sectionId === 'projects' && data.projects.length > 0) {
      return (
        <section key="projects">
          <h2 className="border-b border-[#D4D4D8] pb-1 text-[11.5px] font-bold tracking-[0.06em] text-[#09090B] uppercase">
            Projects
          </h2>
          <div className="mt-2 space-y-2.5">
            {data.projects.map((proj) => (
              <div key={proj.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-bold text-[#09090B]">
                    {proj.title || 'Project Title'}
                    {proj.tools ? (
                      <span className="font-normal text-[#3F3F46]">
                        {' '}
                        | {proj.tools}
                      </span>
                    ) : null}
                  </h3>
                  <span className="tabular-nums text-[0.9em] text-[#3F3F46]">
                    {proj.year}
                  </span>
                </div>
                {proj.summary.trim() ? (
                  <p className="mt-0.5 text-[#27272A]">{proj.summary.trim()}</p>
                ) : null}
                {proj.bullets.filter((b) => b.trim()).length > 0 ? (
                  <ul className={`list-disc pl-5 text-[#27272A] ${dc.list}`}>
                    {proj.bullets
                      .filter((b) => b.trim())
                      .map((bullet, i) => (
                        <li key={`${proj.id}-b-${i}`}>{bullet.trim()}</li>
                      ))}
                  </ul>
                ) : null}
                {proj.url.trim() ? (
                  <p className="mt-0.5 text-[0.86em] text-[#3F3F46]">
                    {proj.url.trim()}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (sectionId === 'education' && data.education.length > 0) {
      return (
        <section key="education">
          <h2 className="border-b border-[#D4D4D8] pb-1 text-[11.5px] font-bold tracking-[0.06em] text-[#09090B] uppercase">
            Education
          </h2>
          <div className="mt-2 space-y-2">
            {data.education.map((edu) => (
              <div key={edu.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-bold text-[#09090B]">
                    {edu.degree || 'Degree'}
                    {edu.institution ? (
                      <span className="font-normal text-[#3F3F46]">
                        {' '}
                        — {edu.institution}
                      </span>
                    ) : null}
                  </h3>
                  <span className="tabular-nums text-[0.9em] text-[#3F3F46]">
                    {edu.year}
                  </span>
                </div>
                {edu.details.trim() ? (
                  <p className="text-[0.92em] text-[#3F3F46]">
                    {edu.details.trim()}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (sectionId === 'certifications' && data.certifications.length > 0) {
      return (
        <section key="certifications">
          <h2 className="border-b border-[#D4D4D8] pb-1 text-[11.5px] font-bold tracking-[0.06em] text-[#09090B] uppercase">
            Certifications
          </h2>
          <ul className="mt-2 space-y-1 text-[#27272A]">
            {data.certifications.map((cert) => (
              <li
                key={cert.id}
                className="flex flex-wrap items-baseline justify-between gap-2"
              >
                <span>
                  <strong className="font-semibold text-[#09090B]">
                    {cert.name || 'Certification'}
                  </strong>
                  {cert.issuer ? ` — ${cert.issuer}` : ''}
                </span>
                <span className="tabular-nums text-[0.9em] text-[#3F3F46]">
                  {cert.year}
                </span>
              </li>
            ))}
          </ul>
        </section>
      );
    }

    return null;
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="print-hidden flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-0.5 rounded-lg border border-[#E4E4E7] bg-white p-1 dark:border-[#242429] dark:bg-[#141418]">
            <button
              type="button"
              onClick={() => onChangeFont('sans')}
              className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                data.resumeFont === 'sans'
                  ? 'bg-[#111113] text-white dark:bg-[#F4F4F5] dark:text-[#111113]'
                  : 'text-[#52525B] hover:text-[#111113] dark:text-[#A1A1AA]'
              }`}
            >
              Sans
            </button>
            <button
              type="button"
              onClick={() => onChangeFont('serif')}
              className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                data.resumeFont === 'serif'
                  ? 'bg-[#111113] text-white dark:bg-[#F4F4F5] dark:text-[#111113]'
                  : 'text-[#52525B] hover:text-[#111113] dark:text-[#A1A1AA]'
              }`}
            >
              Serif
            </button>
          </div>

          <select
            aria-label="Resume spacing density"
            value={data.resumeDensity}
            onChange={(e) => onChangeDensity(e.target.value as ResumeDensityId)}
            className="min-h-[36px] rounded-lg border border-[#E4E4E7] bg-white px-2.5 py-1.5 text-xs font-medium text-[#111113] focus:border-[var(--accent)] focus:outline-none dark:border-[#242429] dark:bg-[#141418] dark:text-[#F4F4F5]"
          >
            <option value="compact">Compact (1-Page)</option>
            <option value="standard">Standard Spacing</option>
            <option value="comfortable">Comfortable</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopyPlainText}
            className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#D4D4D8] bg-white px-3 py-1.5 text-xs font-medium text-[#111113] transition-colors hover:border-[#111113] dark:border-[#323239] dark:bg-[#141418] dark:text-[#F4F4F5]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" strokeWidth={2} />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Copy text</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownloadTxt}
            className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#D4D4D8] bg-white px-3 py-1.5 text-xs font-medium text-[#111113] transition-colors hover:border-[#111113] dark:border-[#323239] dark:bg-[#141418] dark:text-[#F4F4F5]"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>.txt</span>
          </button>

          <button
            type="button"
            onClick={onPrintPdf}
            className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap rounded-lg bg-[var(--accent)] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
          >
            <Printer className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      {/* Pure single-column semantic ATS-safe resume sheet */}
      <article
        id="ats-print-sheet"
        aria-label="ATS-safe resume preview"
        className={`mx-auto w-full rounded-xl border border-[#D4D4D8] bg-white text-[#111113] shadow-sm print:rounded-none print:border-0 print:p-0 print:shadow-none ${dc.sheet} ${
          data.resumeFont === 'serif' ? 'font-serif' : 'font-sans'
        }`}
      >
        {!hasContent ? (
          <div className="py-24 text-center">
            <p className="text-base font-semibold text-[#111113]">
              Your ATS-friendly resume will appear here
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#52525B]">
              Fill in your details on the left or pick a role starter template under Layout. Everything renders in a clean single-column structure that ATS parsers read accurately.
            </p>
          </div>
        ) : (
          <div className={`text-[#18181B] ${dc.wrapper}`}>
            <header className={`border-b border-[#18181B] ${dc.header}`}>
              <h1 className="text-[22px] font-bold leading-tight tracking-tight text-[#09090B]">
                {data.basics.fullName || 'Your Name'}
              </h1>
              {data.basics.targetTitle ? (
                <p className="mt-0.5 text-[13.5px] font-medium text-[#27272A]">
                  {data.basics.targetTitle}
                </p>
              ) : null}
              {contactItems.length > 0 ? (
                <p className="mt-1.5 text-[11.5px] text-[#3F3F46]">
                  {contactItems.join('  |  ')}
                </p>
              ) : null}
            </header>

            {data.sectionOrder.map((secId) => renderSection(secId))}
          </div>
        )}
      </article>
    </div>
  );
};
