import React from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import {AtsAuditReport, EditorTab} from '../types/builder';

interface AtsAuditPanelProps {
  report: AtsAuditReport;
  onJumpToTab: (tab: EditorTab) => void;
  onAddSkill: (keyword: string) => void;
}

export const AtsAuditPanel: React.FC<AtsAuditPanelProps> = ({
  report,
  onJumpToTab,
  onAddSkill,
}) => {
  return (
    <div className="space-y-6 rounded-2xl border border-[#E4E4E7] bg-white p-6 sm:p-8 dark:border-[#242429] dark:bg-[#111114]">
      {/* Summary Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#E4E4E7] pb-6 sm:flex-row sm:items-end dark:border-[#242429]">
        <div>
          <p className="text-xs font-medium text-[#71717A] dark:text-[#A1A1AA]">
            Deterministic parser &amp; content audit
          </p>
          <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-[#111113] dark:text-[#F4F4F5]">
            ATS Readiness Checklist
          </h2>
          <p className="mt-1 text-sm text-[#52525B] dark:text-[#A1A1AA]">
            <span className="tabular-nums font-medium text-[#111113] dark:text-[#F4F4F5]">
              {report.passedCount} of {report.totalCount}
            </span>{' '}
            checks passing ·{' '}
            <span className="tabular-nums">{report.wordCount}</span> words total
          </p>
        </div>

        <div className="text-left sm:text-right">
          <p className="font-display tabular-nums text-4xl font-bold tracking-tight text-[#111113] dark:text-[#F4F4F5]">
            {report.score}%
          </p>
          <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
            Checklist completion
          </p>
        </div>
      </div>

      {/* Checklist rows */}
      <div className="divide-y divide-[#E4E4E7] dark:divide-[#242429]">
        {report.checks.map((check) => {
          const isPass = check.status === 'pass';
          const isWarn = check.status === 'warn';

          return (
            <div
              key={check.id}
              className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-start"
            >
              <div className="flex items-start gap-3">
                {isPass ? (
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#166534] dark:text-[#4ADE80]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                ) : isWarn ? (
                  <AlertCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309] dark:text-[#FBBF24]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                ) : (
                  <XCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#B91C1C] dark:text-[#F87171]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                )}
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold text-[#111113] dark:text-[#F4F4F5]">
                      {check.title}
                    </h3>
                    <span
                      className={`text-xs font-medium ${
                        isPass
                          ? 'text-[#166534] dark:text-[#4ADE80]'
                          : isWarn
                            ? 'text-[#B45309] dark:text-[#FBBF24]'
                            : 'text-[#B91C1C] dark:text-[#F87171]'
                      }`}
                    >
                      {isPass ? 'Pass' : isWarn ? 'Needs polish' : 'Missing'}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    {check.detail}
                  </p>
                  {!isPass ? (
                    <p className="mt-1 text-xs text-[#71717A] dark:text-[#D4D4D8]">
                      Action: {check.suggestion}
                    </p>
                  ) : null}
                </div>
              </div>

              {!isPass ? (
                <button
                  type="button"
                  onClick={() => onJumpToTab(check.targetTab)}
                  className="inline-flex shrink-0 items-center gap-1 self-start whitespace-nowrap text-xs font-medium text-[var(--accent-text)] hover:underline"
                >
                  <span>Edit section</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </button>
              ) : null}
            </div>
          );
        })}
      </div>

      {/* Job description keyword match section */}
      <div className="border-t border-[#E4E4E7] pt-6 dark:border-[#242429]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-base font-semibold text-[#111113] dark:text-[#F4F4F5]">
            Target Job Keyword Match
          </h3>
          <button
            type="button"
            onClick={() => onJumpToTab('jobmatch')}
            className="text-xs font-medium text-[var(--accent-text)] hover:underline"
          >
            {report.keywordMatch ? 'Update job description' : 'Paste a job description'}
          </button>
        </div>

        {report.keywordMatch ? (
          <div className="mt-4 space-y-4">
            <p className="text-sm text-[#52525B] dark:text-[#A1A1AA]">
              <span className="tabular-nums font-semibold text-[#111113] dark:text-[#F4F4F5]">
                {report.keywordMatch.matched.length} of{' '}
                {report.keywordMatch.totalKeywords}
              </span>{' '}
              key terms found ({report.keywordMatch.matchPercent}% overlap).
            </p>
            {report.keywordMatch.missing.length > 0 ? (
              <div>
                <p className="text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]">
                  Missing terms — click to add to your Skills if relevant
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {report.keywordMatch.missing.map((kw) => (
                    <button
                      key={kw}
                      type="button"
                      onClick={() => onAddSkill(kw)}
                      className="rounded-md border border-[#D4D4D8] bg-[#FAFAFA] px-2.5 py-1 text-xs font-medium text-[#111113] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)] dark:border-[#323239] dark:bg-[#16161A] dark:text-[#F4F4F5]"
                    >
                      + {kw}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-xs text-[#166534] dark:text-[#4ADE80]">
                All extracted keywords from the job description are already covered.
              </p>
            )}
          </div>
        ) : (
          <p className="mt-2 text-xs text-[#71717A] dark:text-[#A1A1AA]">
            Paste any target job listing in the Job Match tab to spot missing keywords before you submit your application.
          </p>
        )}
      </div>
    </div>
  );
};
