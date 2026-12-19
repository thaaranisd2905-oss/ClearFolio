import React, {useState} from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  FileCheck2,
  Globe,
  Moon,
  SlidersHorizontal,
  Sun,
  X,
} from 'lucide-react';
import {BuilderData} from '../types/builder';
import {ROLE_TEMPLATES} from '../data/roleTemplates';
import {EMPTY_BUILDER_DATA} from '../data/sampleBuilderData';

interface LandingPageProps {
  hasSavedDraft: boolean;
  themeMode: 'light' | 'dark';
  onToggleTheme: () => void;
  onStartWithTemplate: (template: BuilderData) => void;
  onResumeDraft: () => void;
}

const FAQS = [
  {
    q: 'Why do ATS-safe resumes get fewer automatic rejections?',
    a: 'Applicant Tracking Systems (like Workday, Greenhouse, Lever, and Taleo) read text left-to-right. Multi-column layouts, tables, icons, and text placed inside images often scramble your work history. ClearFolio exports a single-column semantic resume with standard headings and selectable text.',
  },
  {
    q: 'Will my portfolio photo break the ATS resume?',
    a: 'Never. Any portrait photo or project cover image you upload appears exclusively on your Portfolio Website preview and downloaded HTML file. Your ATS Resume PDF stays strictly text-based and parser-safe.',
  },
  {
    q: 'Is ClearFolio good for students and fresh graduates?',
    a: 'Yes. Pick the Fresh Graduate starter template or open the Layout tab to move Education, Skills, and Projects above Work Experience, then switch to Compact (1-Page) spacing.',
  },
  {
    q: 'Where is my personal data stored?',
    a: 'All text and uploaded images remain locally inside your browser with automatic saving. No account is required to build, audit, or download your resume PDF and HTML portfolio.',
  },
];

const PLANS = [
  {
    id: 'free',
    audience: 'For getting started right away',
    name: 'Free Starter',
    price: '$0',
    cadence: '₹0 · forever free',
    cta: 'Start Building Free',
    highlight: false,
    features: [
      'All 5 role starter templates',
      'Single-column ATS resume PDF & .txt export',
      'Real-time 9-point ATS checklist & job keyword match',
      '3 portfolio layouts with HTML download',
      'Section reordering & 1-page compact spacing',
    ],
  },
  {
    id: 'pass',
    audience: 'For active job seekers',
    name: 'Job-Seeker Pass',
    price: '$9',
    cadence: '₹299 · one-time (no subscription)',
    cta: 'Preview Pro Plan',
    highlight: true,
    features: [
      'Everything in Free Starter',
      'Hosted personal link (yourname.clearfolio.app)',
      'Cloud sync across laptop & mobile devices',
      'Save unlimited tailored resumes per job application',
      'Remove subtle footer credit on hosted portfolios',
    ],
  },
  {
    id: 'campus',
    audience: 'For colleges, bootcamps & coaches',
    name: 'Campus & Teams',
    price: 'Custom',
    cadence: 'Annual seat licensing',
    cta: 'Request Campus Access',
    highlight: false,
    features: [
      'Bulk onboarding for placement cohorts',
      'Standardized university-approved resume templates',
      'Cohort ATS readiness review sessions',
      'Dedicated setup support for career teams',
    ],
  },
];

export const LandingPage: React.FC<LandingPageProps> = ({
  hasSavedDraft,
  themeMode,
  onToggleTheme,
  onStartWithTemplate,
  onResumeDraft,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [waitlistEmail, setWaitlistEmail] = useState('');
  const [waitlistSaved, setWaitlistSaved] = useState(false);

  const handlePlanAction = (planId: string) => {
    if (planId === 'free') {
      onStartWithTemplate(ROLE_TEMPLATES[0].data);
      return;
    }
    setWaitlistSaved(false);
    setWaitlistEmail('');
    setSelectedPlan(planId);
  };

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!waitlistEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(waitlistEmail)) {
      return;
    }
    try {
      const existing = JSON.parse(
        window.localStorage.getItem('clearfolio_waitlist_v1') || '[]',
      );
      existing.unshift({
        email: waitlistEmail.trim(),
        plan: selectedPlan,
        createdAt: new Date().toISOString(),
      });
      window.localStorage.setItem('clearfolio_waitlist_v1', JSON.stringify(existing));
    } catch {
      // ignore storage quota
    }
    setWaitlistSaved(true);
  };

  const activePlanObj = PLANS.find((p) => p.id === selectedPlan) || null;

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111113] transition-colors duration-200 dark:bg-[#0B0B0D] dark:text-[#F4F4F5]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#111113] focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to main content
      </a>

      {/* Strict 3-zone Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#E4E4E7] bg-[#FAFAFA]/92 backdrop-blur-md dark:border-[#242429] dark:bg-[#0B0B0D]/92">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6 lg:px-8">
          <a
            href="#top"
            className="font-display shrink-0 whitespace-nowrap text-lg font-bold tracking-tight text-[#111113] dark:text-[#F4F4F5]"
          >
            ClearFolio
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            <a
              href="#how-it-works"
              className="nav-link shrink-0 whitespace-nowrap text-sm font-medium text-[#52525B] transition-colors hover:text-[#111113] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]"
            >
              How It Works
            </a>
            <a
              href="#templates"
              className="nav-link shrink-0 whitespace-nowrap text-sm font-medium text-[#52525B] transition-colors hover:text-[#111113] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]"
            >
              Templates
            </a>
            <a
              href="#pricing"
              className="nav-link shrink-0 whitespace-nowrap text-sm font-medium text-[#52525B] transition-colors hover:text-[#111113] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]"
            >
              Pricing
            </a>
            <a
              href="#faq"
              className="nav-link shrink-0 whitespace-nowrap text-sm font-medium text-[#52525B] transition-colors hover:text-[#111113] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]"
            >
              FAQ
            </a>
          </nav>

          <button
            type="button"
            onClick={
              hasSavedDraft
                ? onResumeDraft
                : () => onStartWithTemplate(ROLE_TEMPLATES[0].data)
            }
            className="inline-flex min-h-[40px] shrink-0 items-center whitespace-nowrap rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
          >
            {hasSavedDraft ? 'Open Builder' : 'Start Free'}
          </button>
        </div>
      </header>

      <main id="main-content">
        {/* Balanced 2-column Hero */}
        <section
          id="top"
          className="mx-auto max-w-[1200px] px-6 pb-16 pt-12 lg:px-8 lg:pb-24 lg:pt-16"
        >
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-7 lg:py-2">
              <div>
                <p className="text-sm font-medium text-[#52525B] dark:text-[#A1A1AA]">
                  ATS-safe resume &amp; portfolio builder
                </p>

                <h1
                  className="font-display mt-4 max-w-2xl font-bold tracking-[-0.03em] text-[#111113] dark:text-[#F4F4F5]"
                  style={{
                    fontSize: 'clamp(2.35rem, 4.3vw, 3.75rem)',
                    lineHeight: 1.05,
                    textWrap: 'balance',
                  }}
                >
                  Fill your details once. Stand out to humans and ATS parsers.
                </h1>

                <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-[#52525B] lg:text-[17px] dark:text-[#A1A1AA]">
                  Enter your experience, projects, and skills in a simple guided form. ClearFolio checks your content against real ATS formatting rules, matches keywords from any job posting, and exports both a crisp PDF resume and a clean HTML portfolio site.
                </p>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={
                    hasSavedDraft
                      ? onResumeDraft
                      : () => onStartWithTemplate(ROLE_TEMPLATES[0].data)
                  }
                  className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-lg bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
                >
                  <span>
                    {hasSavedDraft ? 'Continue Your Draft' : 'Start Building Free'}
                  </span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </button>

                <button
                  type="button"
                  onClick={() => onStartWithTemplate(EMPTY_BUILDER_DATA)}
                  className="inline-flex min-h-[48px] items-center whitespace-nowrap rounded-lg border border-[#D4D4D8] bg-white px-5 py-3 text-sm font-medium text-[#111113] transition-colors hover:border-[#111113] dark:border-[#323239] dark:bg-[#141418] dark:text-[#F4F4F5] dark:hover:border-[#71717A]"
                >
                  Start from blank
                </button>
              </div>
            </div>

            {/* Clean static product output preview */}
            <div className="flex flex-col justify-center rounded-2xl border border-[#E4E4E7] bg-white p-6 shadow-sm lg:col-span-5 lg:p-7 dark:border-[#242429] dark:bg-[#131316]">
              <div className="border-b border-[#18181B] pb-3 dark:border-[#F4F4F5]">
                <p className="font-display text-lg font-bold tracking-tight text-[#111113] dark:text-[#F4F4F5]">
                  Aarav Menon
                </p>
                <p className="text-xs text-[#52525B] dark:text-[#A1A1AA]">
                  Full-Stack Software Engineer · Bengaluru, India
                </p>
              </div>
              <div className="mt-4 space-y-3 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                <div>
                  <p className="font-semibold text-[#111113] dark:text-[#F4F4F5]">
                    EXPERIENCE
                  </p>
                  <p className="mt-1">
                    Software Engineer — Kestrel Financial · Jan 2024 – Present
                  </p>
                  <p className="mt-0.5 text-[#71717A] dark:text-[#A1A1AA]">
                    • Cut weekly reporting export time by 45% across 18,000+ users.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-[#111113] dark:text-[#F4F4F5]">
                    SKILLS
                  </p>
                  <p className="mt-1">
                    TypeScript, React, Node.js, PostgreSQL, REST APIs, WCAG
                  </p>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#E4E4E7] pt-4 text-xs dark:border-[#242429]">
                <span className="font-medium text-[#166534] dark:text-[#4ADE80]">
                  Single-column ATS layout
                </span>
                <span className="text-[#71717A] dark:text-[#A1A1AA]">
                  PDF + .txt + HTML
                </span>
              </div>
            </div>
          </div>

          {/* 4-column plain factual highlight row */}
          <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[#E4E4E7] pt-8 md:grid-cols-4 dark:border-[#242429]">
            <div>
              <p className="font-display tabular-nums text-2xl font-bold text-[#111113] dark:text-[#F4F4F5]">
                5 Roles
              </p>
              <p className="mt-1 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                Starter templates ready to customize
              </p>
            </div>
            <div>
              <p className="font-display tabular-nums text-2xl font-bold text-[#111113] dark:text-[#F4F4F5]">
                9 Checks
              </p>
              <p className="mt-1 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                Live ATS formatting &amp; content audit
              </p>
            </div>
            <div>
              <p className="font-display tabular-nums text-2xl font-bold text-[#111113] dark:text-[#F4F4F5]">
                3 Layouts
              </p>
              <p className="mt-1 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                Editorial, Minimal, and Grid portfolios
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#111113] dark:text-[#F4F4F5]">
                Private
              </p>
              <p className="mt-1 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                Saves locally — no login required to start
              </p>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section
          id="how-it-works"
          className="scroll-mt-20 border-t border-[#E4E4E7] bg-white dark:border-[#242429] dark:bg-[#111114]"
        >
          <div className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8">
            <h2
              className="font-display font-bold tracking-[-0.025em] text-[#111113] dark:text-[#F4F4F5]"
              style={{fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', lineHeight: 1.1}}
            >
              Three simple steps from blank page to ready-to-apply
            </h2>

            <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
              <div>
                <SlidersHorizontal
                  className="h-5 w-5 text-[var(--accent-text)]"
                  strokeWidth={1.75}
                />
                <h3 className="font-display mt-4 text-lg font-semibold text-[#111113] dark:text-[#F4F4F5]">
                  01. Pick your role &amp; enter details
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  Start from a role example tailored to engineers, students, analysts, designers, or operations—then replace the text with your own story.
                </p>
              </div>
              <div>
                <FileCheck2
                  className="h-5 w-5 text-[var(--accent-text)]"
                  strokeWidth={1.75}
                />
                <h3 className="font-display mt-4 text-lg font-semibold text-[#111113] dark:text-[#F4F4F5]">
                  02. Check ATS readiness &amp; keywords
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  Paste any job description to spot missing keywords, reorder sections for your career stage, and tighten bullets with clear action verbs and metrics.
                </p>
              </div>
              <div>
                <Globe
                  className="h-5 w-5 text-[var(--accent-text)]"
                  strokeWidth={1.75}
                />
                <h3 className="font-display mt-4 text-lg font-semibold text-[#111113] dark:text-[#F4F4F5]">
                  03. Export PDF &amp; portfolio site
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  Save a clean single-column PDF resume (plus plain text) and download a standalone responsive HTML portfolio complete with optional photos.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Role Starter Templates */}
        <section
          id="templates"
          className="scroll-mt-20 border-t border-[#E4E4E7] bg-[#FAFAFA] dark:border-[#242429] dark:bg-[#0B0B0D]"
        >
          <div className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8">
            <div className="max-w-2xl">
              <h2
                className="font-display font-bold tracking-[-0.025em] text-[#111113] dark:text-[#F4F4F5]"
                style={{fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', lineHeight: 1.1}}
              >
                Built for different careers, not one rigid form
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                Choose the starter closest to your field to open the builder pre-structured for what recruiters look for first.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {ROLE_TEMPLATES.map((tpl) => (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => onStartWithTemplate(tpl.data)}
                  className="group flex flex-col rounded-2xl border border-[#E4E4E7] bg-white p-6 text-left transition-colors hover:border-[#111113] dark:border-[#242429] dark:bg-[#131316] dark:hover:border-[#71717A]"
                >
                  <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
                    {tpl.audience}
                  </p>
                  <h3 className="font-display mt-2 text-lg font-semibold text-[#111113] dark:text-[#F4F4F5]">
                    {tpl.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    {tpl.description}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-xs font-semibold text-[var(--accent-text)]">
                    <span>Use this template</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      strokeWidth={2}
                    />
                  </span>
                </button>
              ))}

              <button
                type="button"
                onClick={() => onStartWithTemplate(EMPTY_BUILDER_DATA)}
                className="flex flex-col justify-between rounded-2xl border border-dashed border-[#D4D4D8] bg-transparent p-6 text-left transition-colors hover:border-[#111113] dark:border-[#323239] dark:hover:border-[#71717A]"
              >
                <div>
                  <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
                    Any industry or role
                  </p>
                  <h3 className="font-display mt-2 text-lg font-semibold text-[#111113] dark:text-[#F4F4F5]">
                    Start from Blank
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    Prefer typing your own content from scratch? Open an empty workspace with full section reordering.
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#111113] dark:text-[#F4F4F5]">
                  <span>Open blank builder</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* Transparent Pricing */}
        <section
          id="pricing"
          className="scroll-mt-20 border-t border-[#E4E4E7] bg-white dark:border-[#242429] dark:bg-[#111114]"
        >
          <div className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8">
            <div className="max-w-2xl">
              <h2
                className="font-display font-bold tracking-[-0.025em] text-[#111113] dark:text-[#F4F4F5]"
                style={{fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', lineHeight: 1.1}}
              >
                Simple pricing designed for job seekers
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                Everything needed to build and download locally is free. Optional cloud hosting and cohort tools unlock simple one-time or annual pricing.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {PLANS.map((plan) => (
                <div
                  key={plan.id}
                  className={`flex flex-col rounded-2xl border p-7 ${
                    plan.highlight
                      ? 'border-[var(--accent)] bg-[#FAFAFA] dark:bg-[#16161B]'
                      : 'border-[#E4E4E7] bg-[#FAFAFA] dark:border-[#242429] dark:bg-[#141418]'
                  }`}
                >
                  <p className="text-xs font-medium text-[#71717A] dark:text-[#A1A1AA]">
                    {plan.audience}
                  </p>
                  <h3 className="font-display mt-2 text-xl font-bold text-[#111113] dark:text-[#F4F4F5]">
                    {plan.name}
                  </h3>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="font-display tabular-nums text-4xl font-bold text-[#111113] dark:text-[#F4F4F5]">
                      {plan.price}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#71717A] dark:text-[#A1A1AA]">
                    {plan.cadence}
                  </p>

                  <ul className="mt-6 flex-1 space-y-2.5 border-t border-[#E4E4E7] pt-5 text-sm text-[#52525B] dark:border-[#242429] dark:text-[#A1A1AA]">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => handlePlanAction(plan.id)}
                    className={`mt-7 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                      plan.highlight
                        ? 'bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]'
                        : 'border border-[#D4D4D8] bg-white text-[#111113] hover:border-[#111113] dark:border-[#323239] dark:bg-[#1C1C21] dark:text-[#F4F4F5]'
                    }`}
                  >
                    {plan.cta}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          className="scroll-mt-20 border-t border-[#E4E4E7] bg-[#FAFAFA] dark:border-[#242429] dark:bg-[#0B0B0D]"
        >
          <div className="mx-auto max-w-[820px] px-6 py-20 lg:px-8">
            <h2
              className="font-display font-bold tracking-[-0.025em] text-[#111113] dark:text-[#F4F4F5]"
              style={{fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', lineHeight: 1.1}}
            >
              Frequently asked questions
            </h2>

            <div className="mt-8 divide-y divide-[#E4E4E7] border-y border-[#E4E4E7] dark:divide-[#242429] dark:border-[#242429]">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left text-base font-medium text-[#111113] dark:text-[#F4F4F5]"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#71717A] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        strokeWidth={2}
                      />
                    </button>
                    {isOpen ? (
                      <p className="pb-5 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                        {item.a}
                      </p>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E4E4E7] bg-white dark:border-[#242429] dark:bg-[#111114]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-[#71717A] sm:flex-row sm:items-center lg:px-8 dark:text-[#A1A1AA]">
          <p>© {new Date().getFullYear()} ClearFolio · ATS-safe resume &amp; portfolio builder.</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={
                hasSavedDraft
                  ? onResumeDraft
                  : () => onStartWithTemplate(ROLE_TEMPLATES[0].data)
              }
              className="font-medium text-[#111113] hover:underline dark:text-[#F4F4F5]"
            >
              Open Builder
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${themeMode === 'light' ? 'dark' : 'light'} theme`}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] px-3 text-xs font-medium text-[#111113] dark:border-[#2A2A31] dark:bg-[#16161A] dark:text-[#F4F4F5]"
            >
              {themeMode === 'light' ? (
                <>
                  <Moon className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Dark</span>
                </>
              ) : (
                <>
                  <Sun className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Light</span>
                </>
              )}
            </button>
          </div>
        </div>
      </footer>

      {/* Honest Plan Preview / Early Access Modal (No fake billing) */}
      {activePlanObj ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="plan-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedPlan(null);
          }}
        >
          <div className="w-full max-w-md rounded-2xl border border-[#E4E4E7] bg-white p-6 shadow-2xl dark:border-[#2A2A31] dark:bg-[#141418]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
                  Early-access plan preview
                </p>
                <h2
                  id="plan-modal-title"
                  className="font-display mt-1 text-xl font-bold text-[#111113] dark:text-[#F4F4F5]"
                >
                  {activePlanObj.name} ({activePlanObj.price})
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelectedPlan(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E4E4E7] text-[#111113] dark:border-[#323239] dark:text-[#F4F4F5]"
              >
                <X className="h-4 w-4" strokeWidth={2} />
              </button>
            </div>

            {waitlistSaved ? (
              <div className="mt-5 space-y-4">
                <p className="text-sm leading-relaxed text-[#166534] dark:text-[#4ADE80]">
                  Interest saved for {waitlistEmail}. Meanwhile, every local builder feature—including PDF export, ATS audit, and HTML portfolio download—is ready free right now.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPlan(null);
                    onStartWithTemplate(ROLE_TEMPLATES[0].data);
                  }}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-white"
                >
                  Open Free Builder
                </button>
              </div>
            ) : (
              <form onSubmit={handleWaitlistSubmit} className="mt-4 space-y-4">
                <p className="text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  Hosted links and online payments (Stripe / Razorpay) are configured when you publish your business backend. Leave your email to be notified when {activePlanObj.name} opens, or jump straight into the free local builder.
                </p>
                <div>
                  <label
                    htmlFor="waitlist-email"
                    className="block text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]"
                  >
                    Email address
                  </label>
                  <input
                    id="waitlist-email"
                    type="email"
                    required
                    value={waitlistEmail}
                    onChange={(e) => setWaitlistEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-lg border border-[#D4D4D8] bg-white px-3.5 py-2.5 text-sm text-[#111113] focus:border-[var(--accent)] focus:outline-none dark:border-[#323239] dark:bg-[#0F0F12] dark:text-[#F4F4F5]"
                  />
                </div>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-white hover:bg-[var(--accent-hover)]"
                  >
                    Save Early Access
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPlan(null);
                      onStartWithTemplate(ROLE_TEMPLATES[0].data);
                    }}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#D4D4D8] px-4 py-2.5 text-sm font-medium text-[#111113] dark:border-[#323239] dark:text-[#F4F4F5]"
                  >
                    Use Free Now
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
};
