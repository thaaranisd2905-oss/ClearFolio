import React, {useRef, useState} from 'react';
import {
  ArrowDown,
  ArrowUp,
  Download,
  Image as ImageIcon,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  AccentId,
  BuilderCertification,
  BuilderData,
  BuilderEducation,
  BuilderExperience,
  BuilderProject,
  EditorTab,
  KeywordMatchResult,
  PortfolioLayoutId,
  ResumeDensityId,
  ResumeSectionId,
} from '../types/builder';
import {
  ROLE_TEMPLATES,
  SECTION_LABELS,
} from '../data/roleTemplates';
import {PORTFOLIO_ACCENTS} from '../data/sampleBuilderData';
import {
  bulletHasMetric,
  bulletStartsWithActionVerb,
} from '../utils/atsAnalyzer';

interface BuilderEditorProps {
  data: BuilderData;
  activeTab: EditorTab;
  keywordMatch: KeywordMatchResult | null;
  onTabChange: (tab: EditorTab) => void;
  onChange: (next: BuilderData) => void;
  onSelectRoleTemplate: (templateData: BuilderData) => void;
  onLoadSample: () => void;
  onClearAll: () => void;
  onAddSkillFromKeyword: (keyword: string) => void;
}

const INPUT_CLASS =
  'mt-1 w-full rounded-lg border border-[#D4D4D8] bg-white px-3 py-2 text-sm text-[#111113] placeholder:text-[#A1A1AA] focus:border-[var(--accent)] focus:outline-none dark:border-[#323239] dark:bg-[#141418] dark:text-[#F4F4F5]';
const LABEL_CLASS =
  'block text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]';

const EDITOR_TABS: {id: EditorTab; label: string}[] = [
  {id: 'basics', label: 'Contact'},
  {id: 'experience', label: 'Experience'},
  {id: 'projects', label: 'Projects'},
  {id: 'education', label: 'Skills & Edu'},
  {id: 'layout', label: 'Layout'},
  {id: 'jobmatch', label: 'Job Match'},
];

const LAYOUT_OPTIONS: {id: PortfolioLayoutId; label: string; desc: string}[] = [
  {
    id: 'editorial',
    label: 'Editorial Split',
    desc: 'Portrait beside headline with balanced project cards',
  },
  {
    id: 'minimal',
    label: 'Minimal Clean',
    desc: 'Quiet single-column monograph centered on typography',
  },
  {
    id: 'grid',
    label: 'Project Grid',
    desc: 'Showcase-first visual grid ideal for builders & students',
  },
];

const DENSITY_OPTIONS: {id: ResumeDensityId; label: string}[] = [
  {id: 'compact', label: 'Compact (1-Page)'},
  {id: 'standard', label: 'Standard'},
  {id: 'comfortable', label: 'Comfortable'},
];

function readImageAsDataUrl(
  file: File | undefined,
  onLoaded: (dataUrl: string) => void,
) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === 'string') {
      onLoaded(reader.result);
    }
  };
  reader.readAsDataURL(file);
}

export const BuilderEditor: React.FC<BuilderEditorProps> = ({
  data,
  activeTab,
  keywordMatch,
  onTabChange,
  onChange,
  onSelectRoleTemplate,
  onLoadSample,
  onClearAll,
  onAddSkillFromKeyword,
}) => {
  const [skillInput, setSkillInput] = useState('');
  const [importNotice, setImportNotice] = useState('');
  const importRef = useRef<HTMLInputElement>(null);

  const updateBasics = <K extends keyof BuilderData['basics']>(
    key: K,
    value: BuilderData['basics'][K],
  ) => {
    onChange({
      ...data,
      basics: {...data.basics, [key]: value},
    });
  };

  // Experience handlers
  const addExperience = () => {
    const next: BuilderExperience = {
      id: `exp-${Date.now()}`,
      role: '',
      company: '',
      location: '',
      startDate: '',
      endDate: 'Present',
      bullets: [''],
    };
    onChange({...data, experience: [next, ...data.experience]});
  };

  const updateExperience = (id: string, patch: Partial<BuilderExperience>) => {
    onChange({
      ...data,
      experience: data.experience.map((e) => (e.id === id ? {...e, ...patch} : e)),
    });
  };

  const deleteExperience = (id: string) => {
    onChange({
      ...data,
      experience: data.experience.filter((e) => e.id !== id),
    });
  };

  // Project handlers
  const addProject = () => {
    const next: BuilderProject = {
      id: `proj-${Date.now()}`,
      title: '',
      role: '',
      year: String(new Date().getFullYear()),
      tools: '',
      url: '',
      summary: '',
      bullets: [''],
    };
    onChange({...data, projects: [next, ...data.projects]});
  };

  const updateProject = (id: string, patch: Partial<BuilderProject>) => {
    onChange({
      ...data,
      projects: data.projects.map((p) => (p.id === id ? {...p, ...patch} : p)),
    });
  };

  const deleteProject = (id: string) => {
    onChange({
      ...data,
      projects: data.projects.filter((p) => p.id !== id),
    });
  };

  // Skills handlers
  const addSkillsFromInput = () => {
    const tokens = skillInput
      .split(/[,;\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (!tokens.length) return;
    const existingLower = new Set(data.skills.map((s) => s.toLowerCase()));
    const merged = [...data.skills];
    for (const token of tokens) {
      if (!existingLower.has(token.toLowerCase())) {
        merged.push(token);
        existingLower.add(token.toLowerCase());
      }
    }
    onChange({...data, skills: merged});
    setSkillInput('');
  };

  const removeSkill = (skill: string) => {
    onChange({
      ...data,
      skills: data.skills.filter((s) => s !== skill),
    });
  };

  // Education handlers
  const addEducation = () => {
    const next: BuilderEducation = {
      id: `edu-${Date.now()}`,
      degree: '',
      institution: '',
      location: '',
      year: '',
      details: '',
    };
    onChange({...data, education: [...data.education, next]});
  };

  const updateEducation = (id: string, patch: Partial<BuilderEducation>) => {
    onChange({
      ...data,
      education: data.education.map((ed) => (ed.id === id ? {...ed, ...patch} : ed)),
    });
  };

  const deleteEducation = (id: string) => {
    onChange({
      ...data,
      education: data.education.filter((ed) => ed.id !== id),
    });
  };

  // Certification handlers
  const addCertification = () => {
    const next: BuilderCertification = {
      id: `cert-${Date.now()}`,
      name: '',
      issuer: '',
      year: '',
    };
    onChange({...data, certifications: [...data.certifications, next]});
  };

  const updateCertification = (
    id: string,
    patch: Partial<BuilderCertification>,
  ) => {
    onChange({
      ...data,
      certifications: data.certifications.map((c) =>
        c.id === id ? {...c, ...patch} : c,
      ),
    });
  };

  const deleteCertification = (id: string) => {
    onChange({
      ...data,
      certifications: data.certifications.filter((c) => c.id !== id),
    });
  };

  // Section reorder
  const moveSection = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= data.sectionOrder.length) return;
    const nextOrder: ResumeSectionId[] = [...data.sectionOrder];
    [nextOrder[index], nextOrder[target]] = [nextOrder[target], nextOrder[index]];
    onChange({...data, sectionOrder: nextOrder});
  };

  // Backup JSON
  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const slug = (data.basics.fullName || 'resume-portfolio')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-');
    a.href = url;
    a.download = `${slug}-data.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (parsed && parsed.basics && Array.isArray(parsed.experience)) {
          onChange(parsed as BuilderData);
          setImportNotice('Data loaded.');
        } else {
          setImportNotice('Unrecognized JSON format.');
        }
      } catch {
        setImportNotice('Could not read file.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="flex flex-col rounded-2xl border border-[#E4E4E7] bg-white dark:border-[#242429] dark:bg-[#111114]">
      {/* Step Tabs */}
      <div
        role="tablist"
        aria-label="Builder sections"
        className="flex gap-1 overflow-x-auto border-b border-[#E4E4E7] p-2 dark:border-[#242429]"
      >
        {EDITOR_TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onTabChange(tab.id)}
              className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-lg px-2.5 py-2 text-xs font-medium transition-colors ${
                active
                  ? 'bg-[#111113] text-white dark:bg-[#F4F4F5] dark:text-[#111113]'
                  : 'text-[#52525B] hover:bg-[#F4F4F5] hover:text-[#111113] dark:text-[#A1A1AA] dark:hover:bg-[#1C1C21] dark:hover:text-[#F4F4F5]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Form Panel Body */}
      <div className="space-y-5 p-5 sm:p-6">
        {activeTab === 'basics' ? (
          <>
            <div>
              <h2 className="font-display text-base font-semibold text-[#111113] dark:text-[#F4F4F5]">
                Contact &amp; Summary
              </h2>
              <p className="mt-1 text-xs text-[#71717A] dark:text-[#A1A1AA]">
                ATS parsers read your top header first. Keep details clear and accurate.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label htmlFor="b-name" className={LABEL_CLASS}>
                  Full name
                </label>
                <input
                  id="b-name"
                  type="text"
                  value={data.basics.fullName}
                  onChange={(e) => updateBasics('fullName', e.target.value)}
                  placeholder="Alex Rivera"
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label htmlFor="b-title" className={LABEL_CLASS}>
                  Target job title
                </label>
                <input
                  id="b-title"
                  type="text"
                  value={data.basics.targetTitle}
                  onChange={(e) => updateBasics('targetTitle', e.target.value)}
                  placeholder="Software Engineer"
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label htmlFor="b-email" className={LABEL_CLASS}>
                  Email address
                </label>
                <input
                  id="b-email"
                  type="email"
                  value={data.basics.email}
                  onChange={(e) => updateBasics('email', e.target.value)}
                  placeholder="you@example.com"
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label htmlFor="b-phone" className={LABEL_CLASS}>
                  Phone number
                </label>
                <input
                  id="b-phone"
                  type="tel"
                  value={data.basics.phone}
                  onChange={(e) => updateBasics('phone', e.target.value)}
                  placeholder="+91 98765 43210"
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label htmlFor="b-location" className={LABEL_CLASS}>
                  City &amp; country
                </label>
                <input
                  id="b-location"
                  type="text"
                  value={data.basics.location}
                  onChange={(e) => updateBasics('location', e.target.value)}
                  placeholder="Bengaluru, India"
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label htmlFor="b-linkedin" className={LABEL_CLASS}>
                  LinkedIn URL
                </label>
                <input
                  id="b-linkedin"
                  type="text"
                  value={data.basics.linkedin}
                  onChange={(e) => updateBasics('linkedin', e.target.value)}
                  placeholder="linkedin.com/in/username"
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label htmlFor="b-github" className={LABEL_CLASS}>
                  GitHub URL
                </label>
                <input
                  id="b-github"
                  type="text"
                  value={data.basics.github}
                  onChange={(e) => updateBasics('github', e.target.value)}
                  placeholder="github.com/username"
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label htmlFor="b-website" className={LABEL_CLASS}>
                  Personal website (optional)
                </label>
                <input
                  id="b-website"
                  type="text"
                  value={data.basics.website}
                  onChange={(e) => updateBasics('website', e.target.value)}
                  placeholder="yoursite.com"
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="b-summary" className={LABEL_CLASS}>
                  Professional summary
                </label>
                <span className="tabular-nums text-[11px] text-[#71717A] dark:text-[#A1A1AA]">
                  {data.basics.summary.trim().split(/\s+/).filter(Boolean).length} words
                </span>
              </div>
              <textarea
                id="b-summary"
                rows={4}
                value={data.basics.summary}
                onChange={(e) => updateBasics('summary', e.target.value)}
                placeholder="Write 2–3 concise sentences highlighting your role, strengths, and measurable impact."
                className={INPUT_CLASS}
              />
            </div>

            {/* Optional portrait photo — portfolio only */}
            <div className="border-t border-[#E4E4E7] pt-4 dark:border-[#242429]">
              <span className={LABEL_CLASS}>
                Portfolio photo (optional)
              </span>
              <p className="mt-1 text-[11px] text-[#71717A] dark:text-[#A1A1AA]">
                Shown only on your Portfolio Website. Automatically left out of the ATS Resume PDF so parsers stay clean.
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-3">
                {data.basics.photoUrl ? (
                  <img
                    src={data.basics.photoUrl}
                    alt="Uploaded portfolio portrait"
                    className="h-12 w-12 rounded-lg border border-[#E4E4E7] object-cover object-top dark:border-[#323239]"
                  />
                ) : (
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-dashed border-[#D4D4D8] text-[#71717A] dark:border-[#323239]">
                    <ImageIcon className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                )}
                <label className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#D4D4D8] bg-white px-3 py-1.5 text-xs font-medium text-[#111113] transition-colors hover:border-[#111113] dark:border-[#323239] dark:bg-[#141418] dark:text-[#F4F4F5]">
                  <Upload className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>{data.basics.photoUrl ? 'Change photo' : 'Upload photo'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) =>
                      readImageAsDataUrl(e.target.files?.[0], (url) =>
                        updateBasics('photoUrl', url),
                      )
                    }
                  />
                </label>
                {data.basics.photoUrl ? (
                  <button
                    type="button"
                    onClick={() => updateBasics('photoUrl', '')}
                    className="text-xs font-medium text-[#71717A] hover:text-[#B91C1C] dark:text-[#A1A1AA]"
                  >
                    Remove
                  </button>
                ) : null}
              </div>
            </div>
          </>
        ) : null}

        {activeTab === 'experience' ? (
          <>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-base font-semibold text-[#111113] dark:text-[#F4F4F5]">
                  Work Experience
                </h2>
                <p className="mt-1 text-xs text-[#71717A] dark:text-[#A1A1AA]">
                  Start bullets with action verbs and include measurable results where accurate.
                </p>
              </div>
              <button
                type="button"
                onClick={addExperience}
                className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#111113] px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#111113]"
              >
                <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                <span>Add role</span>
              </button>
            </div>

            {data.experience.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#D4D4D8] p-6 text-center dark:border-[#323239]">
                <p className="text-sm text-[#52525B] dark:text-[#A1A1AA]">
                  No work roles yet. Students and freshers can add internships or move Education &amp; Projects to the top under Layout.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-[#E4E4E7] dark:divide-[#242429]">
                {data.experience.map((exp, expIdx) => (
                  <div key={exp.id} className="space-y-3 py-5 first:pt-1 last:pb-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#111113] dark:text-[#F4F4F5]">
                        Role {expIdx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => deleteExperience(exp.id)}
                        className="inline-flex items-center gap-1 text-xs text-[#71717A] transition-colors hover:text-[#B91C1C] dark:text-[#A1A1AA]"
                      >
                        <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <span>Remove</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className={LABEL_CLASS}>Job title</label>
                        <input
                          type="text"
                          value={exp.role}
                          onChange={(e) =>
                            updateExperience(exp.id, {role: e.target.value})
                          }
                          placeholder="Software Engineer"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={LABEL_CLASS}>Company</label>
                        <input
                          type="text"
                          value={exp.company}
                          onChange={(e) =>
                            updateExperience(exp.id, {company: e.target.value})
                          }
                          placeholder="Company Name"
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <div>
                        <label className={LABEL_CLASS}>Location</label>
                        <input
                          type="text"
                          value={exp.location}
                          onChange={(e) =>
                            updateExperience(exp.id, {location: e.target.value})
                          }
                          placeholder="City / Remote"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={LABEL_CLASS}>Start date</label>
                        <input
                          type="text"
                          value={exp.startDate}
                          onChange={(e) =>
                            updateExperience(exp.id, {startDate: e.target.value})
                          }
                          placeholder="Jan 2024"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={LABEL_CLASS}>End date</label>
                        <input
                          type="text"
                          value={exp.endDate}
                          onChange={(e) =>
                            updateExperience(exp.id, {endDate: e.target.value})
                          }
                          placeholder="Present"
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>

                    <div className="space-y-2.5 pt-1">
                      <label className={LABEL_CLASS}>Achievement bullets</label>
                      {exp.bullets.map((bullet, bIdx) => {
                        const trimmed = bullet.trim();
                        const goodVerb = bulletStartsWithActionVerb(trimmed);
                        const hasNum = bulletHasMetric(trimmed);
                        return (
                          <div key={`${exp.id}-b-${bIdx}`}>
                            <div className="flex items-start gap-2">
                              <textarea
                                rows={2}
                                value={bullet}
                                onChange={(e) => {
                                  const nextBullets = [...exp.bullets];
                                  nextBullets[bIdx] = e.target.value;
                                  updateExperience(exp.id, {bullets: nextBullets});
                                }}
                                placeholder="Reduced API latency by 38% by introducing caching..."
                                className={INPUT_CLASS + ' mt-0 flex-1'}
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  const nextBullets = exp.bullets.filter(
                                    (_, i) => i !== bIdx,
                                  );
                                  updateExperience(exp.id, {
                                    bullets: nextBullets.length ? nextBullets : [''],
                                  });
                                }}
                                aria-label="Remove bullet"
                                className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#71717A] hover:bg-[#F4F4F5] hover:text-[#B91C1C] dark:hover:bg-[#1C1C21]"
                              >
                                <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                              </button>
                            </div>
                            {trimmed.length > 10 && (!goodVerb || !hasNum) ? (
                              <p className="mt-1 text-[11px] text-[#71717A] dark:text-[#A1A1AA]">
                                Tip:{' '}
                                {!goodVerb ? 'open with an action verb (Built, Led, Reduced)' : ''}
                                {!goodVerb && !hasNum ? ' · ' : ''}
                                {!hasNum ? 'add a real number or outcome if available' : ''}
                              </p>
                            ) : null}
                          </div>
                        );
                      })}
                      <button
                        type="button"
                        onClick={() =>
                          updateExperience(exp.id, {bullets: [...exp.bullets, '']})
                        }
                        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-text)] hover:underline"
                      >
                        <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                        <span>Add bullet</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        ) : null}

        {activeTab === 'projects' ? (
          <>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-base font-semibold text-[#111113] dark:text-[#F4F4F5]">
                  Projects
                </h2>
                <p className="mt-1 text-xs text-[#71717A] dark:text-[#A1A1AA]">
                  Displayed cleanly on both outputs. Optional cover images appear only on your portfolio site.
                </p>
              </div>
              <button
                type="button"
                onClick={addProject}
                className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#111113] px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#111113]"
              >
                <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                <span>Add project</span>
              </button>
            </div>

            {data.projects.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#D4D4D8] p-6 text-center dark:border-[#323239]">
                <p className="text-sm text-[#52525B] dark:text-[#A1A1AA]">
                  No projects added yet. Add personal, academic, or client work to showcase your skills.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-[#E4E4E7] dark:divide-[#242429]">
                {data.projects.map((proj, pIdx) => (
                  <div key={proj.id} className="space-y-3 py-5 first:pt-1 last:pb-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#111113] dark:text-[#F4F4F5]">
                        Project {pIdx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => deleteProject(proj.id)}
                        className="inline-flex items-center gap-1 text-xs text-[#71717A] transition-colors hover:text-[#B91C1C] dark:text-[#A1A1AA]"
                      >
                        <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <span>Remove</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <div className="sm:col-span-2">
                        <label className={LABEL_CLASS}>Project title</label>
                        <input
                          type="text"
                          value={proj.title}
                          onChange={(e) =>
                            updateProject(proj.id, {title: e.target.value})
                          }
                          placeholder="Inventory Management App"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={LABEL_CLASS}>Year</label>
                        <input
                          type="text"
                          value={proj.year}
                          onChange={(e) =>
                            updateProject(proj.id, {year: e.target.value})
                          }
                          placeholder="2026"
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className={LABEL_CLASS}>Role</label>
                        <input
                          type="text"
                          value={proj.role}
                          onChange={(e) =>
                            updateProject(proj.id, {role: e.target.value})
                          }
                          placeholder="Full-Stack Developer"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={LABEL_CLASS}>Tools / Tech stack</label>
                        <input
                          type="text"
                          value={proj.tools}
                          onChange={(e) =>
                            updateProject(proj.id, {tools: e.target.value})
                          }
                          placeholder="React, Node.js, PostgreSQL"
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>

                    <div>
                      <label className={LABEL_CLASS}>Live or GitHub link</label>
                      <input
                        type="text"
                        value={proj.url}
                        onChange={(e) =>
                          updateProject(proj.id, {url: e.target.value})
                        }
                        placeholder="https://github.com/..."
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label className={LABEL_CLASS}>Short overview</label>
                      <textarea
                        rows={2}
                        value={proj.summary}
                        onChange={(e) =>
                          updateProject(proj.id, {summary: e.target.value})
                        }
                        placeholder="One crisp sentence explaining what this project does and who it serves."
                        className={INPUT_CLASS}
                      />
                    </div>

                    {/* Optional project cover image (portfolio only) */}
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <label className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#D4D4D8] bg-white px-3 py-1.5 text-xs font-medium text-[#111113] transition-colors hover:border-[#111113] dark:border-[#323239] dark:bg-[#141418] dark:text-[#F4F4F5]">
                        <ImageIcon className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <span>
                          {proj.imageUrl ? 'Change cover image' : 'Add portfolio cover image'}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={(e) =>
                            readImageAsDataUrl(e.target.files?.[0], (url) =>
                              updateProject(proj.id, {imageUrl: url}),
                            )
                          }
                        />
                      </label>
                      {proj.imageUrl ? (
                        <button
                          type="button"
                          onClick={() => updateProject(proj.id, {imageUrl: ''})}
                          className="text-xs font-medium text-[#71717A] hover:text-[#B91C1C]"
                        >
                          Remove image
                        </button>
                      ) : null}
                    </div>

                    <div className="space-y-2">
                      <label className={LABEL_CLASS}>Highlights / results</label>
                      {proj.bullets.map((bullet, bIdx) => (
                        <div key={`${proj.id}-b-${bIdx}`} className="flex items-start gap-2">
                          <input
                            type="text"
                            value={bullet}
                            onChange={(e) => {
                              const next = [...proj.bullets];
                              next[bIdx] = e.target.value;
                              updateProject(proj.id, {bullets: next});
                            }}
                            placeholder="Built REST API handling 500+ requests/min..."
                            className={INPUT_CLASS + ' mt-0 flex-1'}
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const next = proj.bullets.filter((_, i) => i !== bIdx);
                              updateProject(proj.id, {
                                bullets: next.length ? next : [''],
                              });
                            }}
                            aria-label="Remove highlight"
                            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#71717A] hover:bg-[#F4F4F5] hover:text-[#B91C1C] dark:hover:bg-[#1C1C21]"
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() =>
                          updateProject(proj.id, {bullets: [...proj.bullets, '']})
                        }
                        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-text)] hover:underline"
                      >
                        <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                        <span>Add highlight</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        ) : null}

        {activeTab === 'education' ? (
          <>
            <div>
              <h2 className="font-display text-base font-semibold text-[#111113] dark:text-[#F4F4F5]">
                Core Skills
              </h2>
              <p className="mt-1 text-xs text-[#71717A] dark:text-[#A1A1AA]">
                Enter comma-separated skills and press Enter or click Add.
              </p>

              <div className="mt-3 flex gap-2">
                <input
                  type="text"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addSkillsFromInput();
                    }
                  }}
                  placeholder="Python, SQL, React, Figma..."
                  className={INPUT_CLASS + ' mt-0 flex-1'}
                />
                <button
                  type="button"
                  onClick={addSkillsFromInput}
                  className="shrink-0 whitespace-nowrap rounded-lg bg-[#111113] px-4 py-2 text-xs font-medium text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#111113]"
                >
                  Add
                </button>
              </div>

              {data.skills.length > 0 ? (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {data.skills.map((skill) => (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => removeSkill(skill)}
                      title="Click to remove"
                      className="inline-flex items-center gap-1 rounded-md border border-[#E4E4E7] bg-[#FAFAFA] px-2.5 py-1 text-xs text-[#111113] transition-colors hover:border-[#FCA5A5] hover:bg-[#FEF2F2] hover:text-[#B91C1C] dark:border-[#2A2A31] dark:bg-[#16161A] dark:text-[#E4E4E7]"
                    >
                      <span>{skill}</span>
                      <span aria-hidden="true" className="text-[#A1A1AA]">
                        ×
                      </span>
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="border-t border-[#E4E4E7] pt-5 dark:border-[#242429]">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-base font-semibold text-[#111113] dark:text-[#F4F4F5]">
                  Education
                </h2>
                <button
                  type="button"
                  onClick={addEducation}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-text)] hover:underline"
                >
                  <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                  <span>Add degree</span>
                </button>
              </div>

              <div className="mt-3 space-y-4">
                {data.education.map((edu) => (
                  <div
                    key={edu.id}
                    className="space-y-2.5 border-b border-[#ECECEE] pb-4 last:border-b-0 last:pb-0 dark:border-[#242429]"
                  >
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => deleteEducation(edu.id)}
                        className="text-xs text-[#71717A] hover:text-[#B91C1C] dark:text-[#A1A1AA]"
                      >
                        Remove
                      </button>
                    </div>
                    <input
                      type="text"
                      value={edu.degree}
                      onChange={(e) =>
                        updateEducation(edu.id, {degree: e.target.value})
                      }
                      placeholder="B.Tech in Computer Science"
                      className={INPUT_CLASS + ' mt-0'}
                    />
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <input
                        type="text"
                        value={edu.institution}
                        onChange={(e) =>
                          updateEducation(edu.id, {institution: e.target.value})
                        }
                        placeholder="University Name"
                        className={INPUT_CLASS + ' mt-0'}
                      />
                      <input
                        type="text"
                        value={edu.year}
                        onChange={(e) =>
                          updateEducation(edu.id, {year: e.target.value})
                        }
                        placeholder="2020 – 2024"
                        className={INPUT_CLASS + ' mt-0'}
                      />
                    </div>
                    <input
                      type="text"
                      value={edu.details}
                      onChange={(e) =>
                        updateEducation(edu.id, {details: e.target.value})
                      }
                      placeholder="GPA, honors, or relevant coursework"
                      className={INPUT_CLASS + ' mt-0'}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-[#E4E4E7] pt-5 dark:border-[#242429]">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-base font-semibold text-[#111113] dark:text-[#F4F4F5]">
                  Certifications
                </h2>
                <button
                  type="button"
                  onClick={addCertification}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-text)] hover:underline"
                >
                  <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                  <span>Add certificate</span>
                </button>
              </div>

              <div className="mt-3 space-y-3">
                {data.certifications.map((cert) => (
                  <div key={cert.id} className="flex items-start gap-2">
                    <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-3">
                      <input
                        type="text"
                        value={cert.name}
                        onChange={(e) =>
                          updateCertification(cert.id, {name: e.target.value})
                        }
                        placeholder="Certificate name"
                        className={INPUT_CLASS + ' mt-0 sm:col-span-2'}
                      />
                      <input
                        type="text"
                        value={cert.year}
                        onChange={(e) =>
                          updateCertification(cert.id, {year: e.target.value})
                        }
                        placeholder="Year"
                        className={INPUT_CLASS + ' mt-0'}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteCertification(cert.id)}
                      aria-label="Remove certification"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#71717A] hover:bg-[#F4F4F5] hover:text-[#B91C1C] dark:hover:bg-[#1C1C21]"
                    >
                      <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : null}

        {activeTab === 'layout' ? (
          <div className="space-y-6">
            {/* Role Starter Templates */}
            <div>
              <h2 className="font-display text-base font-semibold text-[#111113] dark:text-[#F4F4F5]">
                Switch Role Starter Template
              </h2>
              <p className="mt-1 text-xs text-[#71717A] dark:text-[#A1A1AA]">
                Pick a preset tailored to your career path (replaces current sample text).
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {ROLE_TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => onSelectRoleTemplate(tpl.data)}
                    className="rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] p-3 text-left transition-colors hover:border-[#111113] dark:border-[#2A2A31] dark:bg-[#16161A] dark:hover:border-[#71717A]"
                  >
                    <p className="text-sm font-semibold text-[#111113] dark:text-[#F4F4F5]">
                      {tpl.label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#71717A] dark:text-[#A1A1AA]">
                      {tpl.audience}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* ATS Resume Section Order */}
            <div className="border-t border-[#E4E4E7] pt-5 dark:border-[#242429]">
              <h3 className="font-display text-sm font-semibold text-[#111113] dark:text-[#F4F4F5]">
                ATS Resume Section Order
              </h3>
              <p className="mt-1 text-xs text-[#71717A] dark:text-[#A1A1AA]">
                Fresh graduates can move Education &amp; Projects above Experience.
              </p>
              <div className="mt-3 divide-y divide-[#E4E4E7] rounded-xl border border-[#E4E4E7] bg-white dark:divide-[#242429] dark:border-[#242429] dark:bg-[#141418]">
                {data.sectionOrder.map((secId, idx) => (
                  <div
                    key={secId}
                    className="flex items-center justify-between px-3.5 py-2.5"
                  >
                    <span className="text-sm font-medium text-[#111113] dark:text-[#F4F4F5]">
                      <span className="mr-2 tabular-nums text-xs text-[#71717A] dark:text-[#A1A1AA]">
                        {idx + 1}.
                      </span>
                      {SECTION_LABELS[secId]}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveSection(idx, -1)}
                        aria-label={`Move ${SECTION_LABELS[secId]} up`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E4E4E7] text-[#111113] transition-colors hover:bg-[#F4F4F5] disabled:opacity-30 dark:border-[#323239] dark:text-[#F4F4F5] dark:hover:bg-[#1C1C21]"
                      >
                        <ArrowUp className="h-3.5 w-3.5" strokeWidth={2} />
                      </button>
                      <button
                        type="button"
                        disabled={idx === data.sectionOrder.length - 1}
                        onClick={() => moveSection(idx, 1)}
                        aria-label={`Move ${SECTION_LABELS[secId]} down`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E4E4E7] text-[#111113] transition-colors hover:bg-[#F4F4F5] disabled:opacity-30 dark:border-[#323239] dark:text-[#F4F4F5] dark:hover:bg-[#1C1C21]"
                      >
                        <ArrowDown className="h-3.5 w-3.5" strokeWidth={2} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Resume Spacing Density */}
            <div className="border-t border-[#E4E4E7] pt-5 dark:border-[#242429]">
              <h3 className="font-display text-sm font-semibold text-[#111113] dark:text-[#F4F4F5]">
                Resume Spacing
              </h3>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {DENSITY_OPTIONS.map((opt) => {
                  const active = data.resumeDensity === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onChange({...data, resumeDensity: opt.id})}
                      className={`min-h-[40px] rounded-lg border px-2 text-xs font-medium transition-colors ${
                        active
                          ? 'border-[#111113] bg-[#111113] text-white dark:border-[#F4F4F5] dark:bg-[#F4F4F5] dark:text-[#111113]'
                          : 'border-[#E4E4E7] bg-white text-[#52525B] hover:border-[#A1A1AA] dark:border-[#2A2A31] dark:bg-[#141418] dark:text-[#A1A1AA]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Portfolio Website Style */}
            <div className="border-t border-[#E4E4E7] pt-5 dark:border-[#242429]">
              <h3 className="font-display text-sm font-semibold text-[#111113] dark:text-[#F4F4F5]">
                Portfolio Website Layout
              </h3>
              <div className="mt-2.5 space-y-2">
                {LAYOUT_OPTIONS.map((opt) => {
                  const active = data.portfolioLayout === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        onChange({...data, portfolioLayout: opt.id})
                      }
                      className={`flex w-full items-center justify-between rounded-xl border p-3.5 text-left transition-colors ${
                        active
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                          : 'border-[#E4E4E7] bg-white hover:border-[#A1A1AA] dark:border-[#2A2A31] dark:bg-[#141418]'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#111113] dark:text-[#F4F4F5]">
                          {opt.label}
                        </p>
                        <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
                          {opt.desc}
                        </p>
                      </div>
                      <span
                        className={`text-xs font-medium ${
                          active ? 'text-[var(--accent-text)]' : 'text-[#71717A]'
                        }`}
                      >
                        {active ? 'Active' : 'Select'}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center gap-2.5">
                <span className="text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]">
                  Portfolio accent
                </span>
                <div className="flex items-center gap-2">
                  {PORTFOLIO_ACCENTS.map((acc) => (
                    <button
                      key={acc.id}
                      type="button"
                      title={acc.label}
                      aria-label={`Set accent color to ${acc.label}`}
                      onClick={() =>
                        onChange({...data, portfolioAccent: acc.id as AccentId})
                      }
                      className={`h-7 w-7 rounded-full border-2 transition-transform ${
                        data.portfolioAccent === acc.id
                          ? 'scale-110 border-[#111113] dark:border-[#F4F4F5]'
                          : 'border-transparent hover:scale-105'
                      }`}
                      style={{backgroundColor: acc.hex}}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {activeTab === 'jobmatch' ? (
          <>
            <div>
              <h2 className="font-display text-base font-semibold text-[#111113] dark:text-[#F4F4F5]">
                Job Description Keyword Match
              </h2>
              <p className="mt-1 text-xs text-[#71717A] dark:text-[#A1A1AA]">
                Paste any job posting below to compare its important keywords directly against your resume text.
              </p>
            </div>

            <textarea
              rows={6}
              value={data.jobDescription}
              onChange={(e) => onChange({...data, jobDescription: e.target.value})}
              placeholder="Paste a job description here to identify matched and missing keywords..."
              className={INPUT_CLASS}
            />

            {keywordMatch ? (
              <div className="space-y-4 border-t border-[#E4E4E7] pt-4 dark:border-[#242429]">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-medium text-[#111113] dark:text-[#F4F4F5]">
                    Keyword coverage
                  </span>
                  <span className="font-display tabular-nums text-xl font-semibold text-[#111113] dark:text-[#F4F4F5]">
                    {keywordMatch.matchPercent}%
                    <span className="ml-1.5 text-xs font-normal text-[#71717A] dark:text-[#A1A1AA]">
                      ({keywordMatch.matched.length}/{keywordMatch.totalKeywords})
                    </span>
                  </span>
                </div>

                <div className="h-2 w-full overflow-hidden rounded-full bg-[#ECECEE] dark:bg-[#242429]">
                  <div
                    className="h-full rounded-full bg-[var(--accent)] transition-all duration-300"
                    style={{width: `${keywordMatch.matchPercent}%`}}
                  />
                </div>

                {keywordMatch.missing.length > 0 ? (
                  <div>
                    <p className="text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]">
                      Missing keywords — click any term you truly know to add it to Skills
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {keywordMatch.missing.map((kw) => (
                        <button
                          key={kw}
                          type="button"
                          onClick={() => onAddSkillFromKeyword(kw)}
                          className="inline-flex items-center gap-1 rounded-md border border-[#D4D4D8] bg-white px-2.5 py-1 text-xs font-medium text-[#111113] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)] dark:border-[#323239] dark:bg-[#141418] dark:text-[#F4F4F5]"
                        >
                          <Plus className="h-3 w-3" strokeWidth={2} />
                          <span>{kw}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}

                {keywordMatch.matched.length > 0 ? (
                  <div>
                    <p className="text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]">
                      Already present in your resume
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#71717A] dark:text-[#A1A1AA]">
                      {keywordMatch.matched.join(' · ')}
                    </p>
                  </div>
                ) : null}
              </div>
            ) : (
              <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
                Enter at least a short paragraph from a job listing to compute keyword matches.
              </p>
            )}
          </>
        ) : null}
      </div>

      {/* Footer Utility Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E4E4E7] bg-[#FAFAFA] px-5 py-3 dark:border-[#242429] dark:bg-[#0F0F12]">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <button
            type="button"
            onClick={onLoadSample}
            className="inline-flex items-center gap-1 font-medium text-[#52525B] transition-colors hover:text-[#111113] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Reset sample</span>
          </button>
          <button
            type="button"
            onClick={onClearAll}
            className="font-medium text-[#52525B] transition-colors hover:text-[#B91C1C] dark:text-[#A1A1AA] dark:hover:text-[#FCA5A5]"
          >
            Start blank
          </button>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1 font-medium text-[#52525B] transition-colors hover:text-[#111113] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Save JSON</span>
          </button>
          <button
            type="button"
            onClick={() => importRef.current?.click()}
            className="inline-flex items-center gap-1 font-medium text-[#52525B] transition-colors hover:text-[#111113] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]"
          >
            <Upload className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Load JSON</span>
          </button>
          <input
            ref={importRef}
            type="file"
            accept="application/json"
            className="sr-only"
            onChange={(e) => handleImportJson(e.target.files?.[0])}
          />
          {importNotice ? (
            <span className="text-[#166534] dark:text-[#4ADE80]">{importNotice}</span>
          ) : null}
        </div>
      </div>
    </div>
  );
};
