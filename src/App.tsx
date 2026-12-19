import {useEffect, useMemo, useState} from 'react';
import {ArrowLeft, Moon, Printer, Sun} from 'lucide-react';
import {
  AccentId,
  AppPage,
  BuilderData,
  EditorTab,
  PortfolioLayoutId,
  ResumeDensityId,
  WorkspaceView,
} from './types/builder';
import {
  EMPTY_BUILDER_DATA,
  PORTFOLIO_ACCENTS,
  SAMPLE_BUILDER_DATA,
} from './data/sampleBuilderData';
import {DEFAULT_SECTION_ORDER} from './data/roleTemplates';
import {runAtsAudit} from './utils/atsAnalyzer';
import {LandingPage} from './components/LandingPage';
import {BuilderEditor} from './components/BuilderEditor';
import {AtsResumePreview} from './components/AtsResumePreview';
import {PortfolioPreview} from './components/PortfolioPreview';
import {AtsAuditPanel} from './components/AtsAuditPanel';

const STORAGE_KEY = 'clearfolio_ats_builder_v2';
const THEME_STORAGE_KEY = 'clearfolio_theme_mode_v1';

function readSavedDraft(): {data: BuilderData; exists: boolean} {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {data: SAMPLE_BUILDER_DATA, exists: false};
    const parsed = JSON.parse(raw) as Partial<BuilderData>;
    if (!parsed.basics || !Array.isArray(parsed.experience)) {
      return {data: SAMPLE_BUILDER_DATA, exists: false};
    }
    return {
      exists: true,
      data: {
        basics: {...SAMPLE_BUILDER_DATA.basics, ...parsed.basics},
        skills: Array.isArray(parsed.skills) ? parsed.skills : [],
        experience: Array.isArray(parsed.experience) ? parsed.experience : [],
        projects: Array.isArray(parsed.projects) ? parsed.projects : [],
        education: Array.isArray(parsed.education) ? parsed.education : [],
        certifications: Array.isArray(parsed.certifications)
          ? parsed.certifications
          : [],
        jobDescription:
          typeof parsed.jobDescription === 'string'
            ? parsed.jobDescription
            : '',
        portfolioAccent: parsed.portfolioAccent || 'cobalt',
        portfolioLayout: parsed.portfolioLayout || 'editorial',
        resumeFont: parsed.resumeFont === 'serif' ? 'serif' : 'sans',
        resumeDensity: parsed.resumeDensity || 'standard',
        sectionOrder:
          Array.isArray(parsed.sectionOrder) && parsed.sectionOrder.length === 6
            ? parsed.sectionOrder
            : DEFAULT_SECTION_ORDER,
      },
    };
  } catch {
    return {data: SAMPLE_BUILDER_DATA, exists: false};
  }
}

function loadThemeMode(): 'light' | 'dark' {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark'
      ? 'dark'
      : 'light';
  } catch {
    return 'light';
  }
}

export default function App() {
  const initial = useMemo(() => readSavedDraft(), []);
  const [page, setPage] = useState<AppPage>('landing');
  const [hasSavedDraft, setHasSavedDraft] = useState<boolean>(initial.exists);
  const [data, setData] = useState<BuilderData>(initial.data);
  const [themeMode, setThemeMode] = useState<'light' | 'dark'>(loadThemeMode);
  const [view, setView] = useState<WorkspaceView>('resume');
  const [editorTab, setEditorTab] = useState<EditorTab>('basics');
  const [mobilePane, setMobilePane] = useState<'form' | 'preview'>('form');

  const auditReport = useMemo(() => runAtsAudit(data), [data]);

  // Persist edits locally only after user actively enters builder or edits
  useEffect(() => {
    if (!hasSavedDraft) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore quota errors cleanly
    }
  }, [data, hasSavedDraft]);

  // Sync theme mode and accent palette variables
  useEffect(() => {
    const root = document.documentElement;
    if (themeMode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, themeMode);
    } catch {
      // ignore
    }

    const palette =
      PORTFOLIO_ACCENTS.find((p) => p.id === data.portfolioAccent) ||
      PORTFOLIO_ACCENTS[0];
    root.style.setProperty('--accent', palette.hex);
    root.style.setProperty(
      '--accent-text',
      themeMode === 'dark' ? palette.darkHex : palette.hex,
    );
    root.style.setProperty('--accent-hover', palette.hoverHex);
  }, [themeMode, data.portfolioAccent]);

  const handleToggleTheme = () => {
    setThemeMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleStartWithTemplate = (template: BuilderData) => {
    setData(template);
    setHasSavedDraft(true);
    setEditorTab('basics');
    setView('resume');
    setMobilePane('form');
    setPage('builder');
    window.scrollTo({top: 0, behavior: 'auto'});
  };

  const handleResumeDraft = () => {
    setPage('builder');
    window.scrollTo({top: 0, behavior: 'auto'});
  };

  const handleUpdateData = (next: BuilderData) => {
    setHasSavedDraft(true);
    setData(next);
  };

  const handlePrintPdf = () => {
    setView('resume');
    setMobilePane('preview');
    window.setTimeout(() => {
      window.print();
    }, 80);
  };

  const handleJumpToTab = (tab: EditorTab) => {
    setEditorTab(tab);
    setMobilePane('form');
  };

  const handleAddSkillFromKeyword = (keyword: string) => {
    const exists = data.skills.some(
      (s) => s.toLowerCase() === keyword.toLowerCase(),
    );
    if (!exists) {
      handleUpdateData({
        ...data,
        skills: [...data.skills, keyword],
      });
    }
  };

  if (page === 'landing') {
    return (
      <LandingPage
        hasSavedDraft={hasSavedDraft}
        themeMode={themeMode}
        onToggleTheme={handleToggleTheme}
        onStartWithTemplate={handleStartWithTemplate}
        onResumeDraft={handleResumeDraft}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111113] transition-colors duration-200 dark:bg-[#0B0B0D] dark:text-[#F4F4F5] print:bg-white print:text-black">
      {/* Strict 3-zone Builder Top Bar */}
      <header className="print-hidden sticky top-0 z-40 border-b border-[#E4E4E7] bg-[#FAFAFA]/92 backdrop-blur-md dark:border-[#242429] dark:bg-[#0B0B0D]/92">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand wordmark returning to home */}
          <button
            type="button"
            onClick={() => {
              setPage('landing');
              window.scrollTo({top: 0, behavior: 'auto'});
            }}
            className="font-display inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-lg font-bold tracking-tight text-[#111113] dark:text-[#F4F4F5]"
          >
            <ArrowLeft className="h-4 w-4 text-[#71717A]" strokeWidth={2} />
            <span>ClearFolio</span>
          </button>

          {/* Zone 2: Clean single-line view switcher */}
          <nav
            aria-label="Output views"
            className="hidden items-center gap-7 md:flex"
          >
            <button
              type="button"
              onClick={() => setView('resume')}
              className={`nav-link shrink-0 whitespace-nowrap text-sm font-medium transition-colors ${
                view === 'resume'
                  ? 'nav-link-active text-[#111113] dark:text-[#F4F4F5]'
                  : 'text-[#52525B] hover:text-[#111113] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]'
              }`}
            >
              ATS Resume
            </button>
            <button
              type="button"
              onClick={() => setView('portfolio')}
              className={`nav-link shrink-0 whitespace-nowrap text-sm font-medium transition-colors ${
                view === 'portfolio'
                  ? 'nav-link-active text-[#111113] dark:text-[#F4F4F5]'
                  : 'text-[#52525B] hover:text-[#111113] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]'
              }`}
            >
              Portfolio Site
            </button>
            <button
              type="button"
              onClick={() => setView('audit')}
              className={`nav-link shrink-0 whitespace-nowrap text-sm font-medium transition-colors ${
                view === 'audit'
                  ? 'nav-link-active text-[#111113] dark:text-[#F4F4F5]'
                  : 'text-[#52525B] hover:text-[#111113] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]'
              }`}
            >
              ATS Audit ({auditReport.passedCount}/{auditReport.totalCount})
            </button>
          </nav>

          {/* Zone 3: Primary export CTA */}
          <button
            type="button"
            onClick={handlePrintPdf}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
          >
            <Printer className="h-4 w-4" strokeWidth={1.75} />
            <span>Export PDF</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8 print:m-0 print:max-w-full print:p-0">
        {/* Compact Status Strip */}
        <div className="print-hidden mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E4E7] pb-5 dark:border-[#242429]">
          <div>
            <h1 className="font-display text-xl font-bold tracking-tight text-[#111113] sm:text-2xl dark:text-[#F4F4F5]">
              Resume &amp; Portfolio Workspace
            </h1>
            <p className="mt-1 text-xs text-[#52525B] sm:text-sm dark:text-[#A1A1AA]">
              Edit on the left. Switch templates, reorder sections, or add optional portfolio photos under Layout.
            </p>
          </div>
          <div className="flex items-center gap-5 text-sm">
            <div>
              <span className="font-display tabular-nums text-xl font-bold text-[#111113] dark:text-[#F4F4F5]">
                {auditReport.score}%
              </span>
              <span className="ml-1.5 text-xs text-[#71717A] dark:text-[#A1A1AA]">
                ATS checklist
              </span>
            </div>
            <div className="h-6 w-px bg-[#E4E4E7] dark:bg-[#242429]" aria-hidden="true" />
            <div>
              <span className="font-display tabular-nums text-xl font-bold text-[#111113] dark:text-[#F4F4F5]">
                {auditReport.passedCount}/{auditReport.totalCount}
              </span>
              <span className="ml-1.5 text-xs text-[#71717A] dark:text-[#A1A1AA]">
                passing
              </span>
            </div>
          </div>
        </div>

        {/* Mobile pane switcher */}
        <div className="print-hidden mb-5 flex gap-1 rounded-xl border border-[#E4E4E7] bg-white p-1 lg:hidden dark:border-[#242429] dark:bg-[#141418]">
          <button
            type="button"
            onClick={() => setMobilePane('form')}
            className={`min-h-[44px] flex-1 rounded-lg text-sm font-medium transition-colors ${
              mobilePane === 'form'
                ? 'bg-[#111113] text-white dark:bg-[#F4F4F5] dark:text-[#111113]'
                : 'text-[#52525B] dark:text-[#A1A1AA]'
            }`}
          >
            Edit Details
          </button>
          <button
            type="button"
            onClick={() => setMobilePane('preview')}
            className={`min-h-[44px] flex-1 rounded-lg text-sm font-medium transition-colors ${
              mobilePane === 'preview'
                ? 'bg-[#111113] text-white dark:bg-[#F4F4F5] dark:text-[#111113]'
                : 'text-[#52525B] dark:text-[#A1A1AA]'
            }`}
          >
            Preview &amp; Export
          </button>
        </div>

        {/* Main 2-column Builder Workspace */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12 print:block">
          <div
            className={`print-hidden lg:col-span-5 ${
              mobilePane === 'form' ? 'block' : 'hidden lg:block'
            }`}
          >
            <BuilderEditor
              data={data}
              activeTab={editorTab}
              keywordMatch={auditReport.keywordMatch}
              onTabChange={setEditorTab}
              onChange={handleUpdateData}
              onSelectRoleTemplate={(tpl) => handleUpdateData(tpl)}
              onLoadSample={() => handleUpdateData(SAMPLE_BUILDER_DATA)}
              onClearAll={() => handleUpdateData(EMPTY_BUILDER_DATA)}
              onAddSkillFromKeyword={handleAddSkillFromKeyword}
            />
          </div>

          <div
            className={`print-only-full lg:sticky lg:top-24 lg:col-span-7 ${
              mobilePane === 'preview' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="print-hidden mb-4 flex flex-wrap items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="Preview mode"
                className="inline-flex items-center gap-1 rounded-lg border border-[#E4E4E7] bg-white p-1 dark:border-[#242429] dark:bg-[#141418]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={view === 'resume'}
                  onClick={() => setView('resume')}
                  className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    view === 'resume'
                      ? 'bg-[#111113] text-white dark:bg-[#F4F4F5] dark:text-[#111113]'
                      : 'text-[#52525B] hover:text-[#111113] dark:text-[#A1A1AA]'
                  }`}
                >
                  ATS Resume
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={view === 'portfolio'}
                  onClick={() => setView('portfolio')}
                  className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    view === 'portfolio'
                      ? 'bg-[#111113] text-white dark:bg-[#F4F4F5] dark:text-[#111113]'
                      : 'text-[#52525B] hover:text-[#111113] dark:text-[#A1A1AA]'
                  }`}
                >
                  Portfolio Site
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={view === 'audit'}
                  onClick={() => setView('audit')}
                  className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    view === 'audit'
                      ? 'bg-[#111113] text-white dark:bg-[#F4F4F5] dark:text-[#111113]'
                      : 'text-[#52525B] hover:text-[#111113] dark:text-[#A1A1AA]'
                  }`}
                >
                  ATS Check ({auditReport.passedCount}/{auditReport.totalCount})
                </button>
              </div>
            </div>

            {view === 'resume' ? (
              <AtsResumePreview
                data={data}
                onChangeFont={(resumeFont) =>
                  handleUpdateData({...data, resumeFont})
                }
                onChangeDensity={(resumeDensity: ResumeDensityId) =>
                  handleUpdateData({...data, resumeDensity})
                }
                onPrintPdf={handlePrintPdf}
              />
            ) : null}

            {view === 'portfolio' ? (
              <PortfolioPreview
                data={data}
                onChangeAccent={(portfolioAccent: AccentId) =>
                  handleUpdateData({...data, portfolioAccent})
                }
                onChangeLayout={(portfolioLayout: PortfolioLayoutId) =>
                  handleUpdateData({...data, portfolioLayout})
                }
              />
            ) : null}

            {view === 'audit' ? (
              <AtsAuditPanel
                report={auditReport}
                onJumpToTab={handleJumpToTab}
                onAddSkill={handleAddSkillFromKeyword}
              />
            ) : null}
          </div>
        </div>
      </main>

      <footer className="print-hidden mt-14 border-t border-[#E4E4E7] bg-white dark:border-[#242429] dark:bg-[#111114]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-4 px-4 py-6 text-xs text-[#71717A] sm:flex-row sm:items-center sm:px-6 lg:px-8 dark:text-[#A1A1AA]">
          <p>
            Saved privately inside your browser. No sign-up required to export PDF or HTML.
          </p>
          <button
            type="button"
            onClick={handleToggleTheme}
            aria-label={`Switch to ${themeMode === 'light' ? 'dark' : 'light'} theme`}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] px-3 text-xs font-medium text-[#111113] transition-colors hover:border-[#A1A1AA] dark:border-[#2A2A31] dark:bg-[#16161A] dark:text-[#F4F4F5]"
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
      </footer>
    </div>
  );
}
