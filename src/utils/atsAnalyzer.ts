import {
  AtsAuditReport,
  AuditCheck,
  BuilderData,
  KeywordMatchResult,
} from '../types/builder';

const ACTION_VERBS = new Set([
  'accelerated',
  'achieved',
  'architected',
  'automated',
  'built',
  'collaborated',
  'configured',
  'consolidated',
  'coordinated',
  'created',
  'cut',
  'delivered',
  'deployed',
  'designed',
  'developed',
  'directed',
  'drove',
  'engineered',
  'established',
  'executed',
  'expanded',
  'generated',
  'grew',
  'implemented',
  'improved',
  'increased',
  'initiated',
  'integrated',
  'launched',
  'led',
  'maintained',
  'managed',
  'mentored',
  'migrated',
  'modernized',
  'negotiated',
  'optimized',
  'orchestrated',
  'oversaw',
  'partnered',
  'pioneered',
  'planned',
  'produced',
  'published',
  'reduced',
  'redesigned',
  'refactored',
  'resolved',
  'revamped',
  'scaled',
  'shipped',
  'simplified',
  'spearheaded',
  'standardised',
  'standardized',
  'streamlined',
  'strengthened',
  'supervised',
  'tested',
  'trained',
  'transformed',
]);

const STOP_WORDS = new Set([
  'a', 'about', 'above', 'across', 'after', 'all', 'also', 'am', 'an', 'and',
  'any', 'are', 'as', 'at', 'be', 'been', 'before', 'being', 'both', 'but',
  'by', 'can', 'company', 'could', 'day', 'did', 'do', 'does', 'doing', 'done',
  'during', 'each', 'e.g', 'etc', 'experience', 'for', 'from', 'good', 'great',
  'had', 'has', 'have', 'having', 'help', 'here', 'high', 'highly', 'his',
  'her', 'how', 'ideal', 'in', 'including', 'into', 'is', 'it', 'its', 'job',
  'join', 'just', 'like', 'looking', 'make', 'may', 'more', 'most', 'must',
  'need', 'new', 'not', 'of', 'on', 'one', 'only', 'opportunity', 'or', 'other',
  'our', 'out', 'over', 'own', 'plus', 'preferred', 'position', 'qualifications',
  'related', 'required', 'requirements', 'responsibilities', 'role', 'same',
  'should', 'skills', 'some', 'strong', 'such', 'team', 'teams', 'than', 'that',
  'the', 'their', 'them', 'then', 'there', 'these', 'they', 'this', 'those',
  'through', 'to', 'too', 'under', 'up', 'us', 'use', 'using', 'very', 'was',
  'we', 'well', 'were', 'what', 'when', 'where', 'which', 'while', 'who', 'will',
  'with', 'within', 'work', 'working', 'would', 'year', 'years', 'you', 'your',
  'ability', 'candidate', 'environment', 'excellent', 'fast', 'paced', 'proven',
  'familiarity', 'knowledge', 'understanding', 'equivalent', 'degree', 'bachelor',
  'master', 'bonus', 'nice', 'benefit', 'benefits', 'salary', 'full', 'time',
  'part', 'remote', 'hybrid', 'onsite', 'office', 'based', 'ensure', 'deliver',
  'support', 'build', 'develop', 'create', 'manage', 'drive', 'lead', 'collaborate',
]);

function countWords(text: string): number {
  return text
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

export function extractResumeText(data: BuilderData): string {
  const lines: string[] = [];

  if (data.basics.fullName) lines.push(data.basics.fullName);
  if (data.basics.targetTitle) lines.push(data.basics.targetTitle);

  const contact = [
    data.basics.email,
    data.basics.phone,
    data.basics.location,
    data.basics.linkedin,
    data.basics.github,
    data.basics.website,
  ].filter(Boolean);
  if (contact.length > 0) lines.push(contact.join(' | '));

  const sectionsMap: Record<string, () => void> = {
    summary: () => {
      if (data.basics.summary.trim()) {
        lines.push('', 'SUMMARY', data.basics.summary.trim());
      }
    },
    skills: () => {
      if (data.skills.length > 0) {
        lines.push('', 'SKILLS', data.skills.join(', '));
      }
    },
    experience: () => {
      if (data.experience.length > 0) {
        lines.push('', 'EXPERIENCE');
        for (const exp of data.experience) {
          const header = [exp.role, exp.company].filter(Boolean).join(' — ');
          const meta = [exp.location, [exp.startDate, exp.endDate].filter(Boolean).join(' – ')]
            .filter(Boolean)
            .join(' | ');
          if (header) lines.push(header);
          if (meta) lines.push(meta);
          for (const b of exp.bullets) {
            if (b.trim()) lines.push(`- ${b.trim()}`);
          }
          lines.push('');
        }
      }
    },
    projects: () => {
      if (data.projects.length > 0) {
        lines.push('', 'PROJECTS');
        for (const proj of data.projects) {
          const titleLine = [proj.title, proj.year].filter(Boolean).join(' | ');
          if (titleLine) lines.push(titleLine);
          const sub = [proj.role, proj.tools].filter(Boolean).join(' — ');
          if (sub) lines.push(sub);
          if (proj.summary.trim()) lines.push(proj.summary.trim());
          for (const b of proj.bullets) {
            if (b.trim()) lines.push(`- ${b.trim()}`);
          }
          if (proj.url.trim()) lines.push(proj.url.trim());
          lines.push('');
        }
      }
    },
    education: () => {
      if (data.education.length > 0) {
        lines.push('', 'EDUCATION');
        for (const edu of data.education) {
          const title = [edu.degree, edu.institution].filter(Boolean).join(' — ');
          const meta = [edu.location, edu.year].filter(Boolean).join(' | ');
          if (title) lines.push(title);
          if (meta) lines.push(meta);
          if (edu.details.trim()) lines.push(edu.details.trim());
          lines.push('');
        }
      }
    },
    certifications: () => {
      if (data.certifications.length > 0) {
        lines.push('', 'CERTIFICATIONS');
        for (const cert of data.certifications) {
          const line = [cert.name, cert.issuer, cert.year].filter(Boolean).join(' — ');
          if (line) lines.push(line);
        }
      }
    },
  };

  for (const sec of data.sectionOrder) {
    sectionsMap[sec]?.();
  }

  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

export function bulletStartsWithActionVerb(bullet: string): boolean {
  const firstWord = bullet
    .trim()
    .replace(/^[-•*]\s*/, '')
    .split(/\s+/)[0]
    ?.toLowerCase()
    .replace(/[^a-z]/g, '');
  if (!firstWord) return false;
  return ACTION_VERBS.has(firstWord);
}

export function bulletHasMetric(bullet: string): boolean {
  return /(\d+%|\$[\d,]+|\b\d{1,3}(?:,\d{3})*\+?|\b\d+\s*(?:x|ms|s|sec|min|hr|hrs|hours|days|weeks|months|years|users|clients|projects|teams|components|rows|k|m)\b)/i.test(
    bullet,
  );
}

function computeKeywordMatch(
  data: BuilderData,
  jd: string,
): KeywordMatchResult | null {
  const cleanedJd = jd.trim();
  if (cleanedJd.length < 20) return null;

  // Preserve common technical tokens with +, #, or .
  const rawTokens = cleanedJd.match(/[A-Za-z][A-Za-z0-9+#.-]{1,}/g) || [];
  const freq = new Map<string, {display: string; count: number}>();

  for (const raw of rawTokens) {
    const normalized = raw.replace(/[.,;:!?)]+$/, '').toLowerCase();
    if (normalized.length < 2 || STOP_WORDS.has(normalized)) continue;
    if (/^\d+$/.test(normalized)) continue;

    const existing = freq.get(normalized);
    if (existing) {
      existing.count += 1;
    } else {
      freq.set(normalized, {
        display: raw.replace(/[.,;:!?)]+$/, ''),
        count: 1,
      });
    }
  }

  // Prefer higher-frequency or capitalized/technical tokens up to 18 keywords
  const sorted = Array.from(freq.entries())
    .sort((a, b) => {
      const aTech = /[+#.]/.test(a[1].display) || /[A-Z]/.test(a[1].display.slice(1)) ? 1 : 0;
      const bTech = /[+#.]/.test(b[1].display) || /[A-Z]/.test(b[1].display.slice(1)) ? 1 : 0;
      if (b[1].count !== a[1].count) return b[1].count - a[1].count;
      return bTech - aTech;
    })
    .slice(0, 18);

  const resumeCorpus = extractResumeText(data).toLowerCase();
  const matched: string[] = [];
  const missing: string[] = [];

  for (const [norm, meta] of sorted) {
    if (resumeCorpus.includes(norm)) {
      matched.push(meta.display);
    } else {
      missing.push(meta.display);
    }
  }

  const totalKeywords = matched.length + missing.length;
  const matchPercent =
    totalKeywords === 0 ? 0 : Math.round((matched.length / totalKeywords) * 100);

  return {
    totalKeywords,
    matched,
    missing,
    matchPercent,
  };
}

export function runAtsAudit(data: BuilderData): AtsAuditReport {
  const fullText = extractResumeText(data);
  const wordCount = countWords(fullText);

  const checks: AuditCheck[] = [];

  // 1. Name & target role
  const hasName = data.basics.fullName.trim().length >= 2;
  const hasTitle = data.basics.targetTitle.trim().length >= 2;
  checks.push({
    id: 'identity',
    title: 'Full name & target job title',
    status: hasName && hasTitle ? 'pass' : hasName || hasTitle ? 'warn' : 'fail',
    detail:
      hasName && hasTitle
        ? `${data.basics.fullName} — ${data.basics.targetTitle}`
        : 'Both your full name and target role should sit at the top.',
    suggestion: 'Add your full name and target job title under Contact.',
    targetTab: 'basics',
  });

  // 2. Contact reachability
  const hasEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.basics.email.trim());
  const hasPhone = data.basics.phone.trim().replace(/\D/g, '').length >= 7;
  const hasLocation = data.basics.location.trim().length >= 2;
  const contactCount = [hasEmail, hasPhone, hasLocation].filter(Boolean).length;
  checks.push({
    id: 'contact',
    title: 'Complete contact details',
    status: contactCount === 3 ? 'pass' : contactCount >= 2 ? 'warn' : 'fail',
    detail: `${contactCount} of 3 essential details provided (email, phone, location).`,
    suggestion: 'Include a valid email, phone number, and city/country.',
    targetTab: 'basics',
  });

  // 3. Professional Summary
  const summaryWords = countWords(data.basics.summary);
  checks.push({
    id: 'summary',
    title: 'Focused professional summary',
    status:
      summaryWords >= 25 && summaryWords <= 85
        ? 'pass'
        : summaryWords > 0
          ? 'warn'
          : 'fail',
    detail:
      summaryWords === 0
        ? 'No summary provided yet.'
        : `${summaryWords} words (recommended: 25–85 words).`,
    suggestion:
      summaryWords > 85
        ? 'Trim your summary under 85 words so recruiters scan it quickly.'
        : 'Write 2–3 concise sentences covering your role, years, and core strengths.',
    targetTab: 'basics',
  });

  // 4. Skills density
  const skillCount = data.skills.filter((s) => s.trim()).length;
  checks.push({
    id: 'skills',
    title: 'Scannable skills section',
    status: skillCount >= 8 ? 'pass' : skillCount >= 4 ? 'warn' : 'fail',
    detail: `${skillCount} skills listed (recommended: 8–20 relevant skills).`,
    suggestion: 'List technical tools, languages, and domain strengths separated cleanly.',
    targetTab: 'education',
  });

  // 5. Experience or Projects content
  const expBullets = data.experience.flatMap((e) =>
    e.bullets.map((b) => b.trim()).filter(Boolean),
  );
  const projBullets = data.projects.flatMap((p) =>
    p.bullets.map((b) => b.trim()).filter(Boolean),
  );
  const allBullets = [...expBullets, ...projBullets];

  checks.push({
    id: 'experience',
    title: 'Structured experience & projects',
    status:
      data.experience.length >= 1 && expBullets.length >= 2
        ? 'pass'
        : data.projects.length >= 1 && projBullets.length >= 2
          ? 'warn'
          : 'fail',
    detail: `${data.experience.length} roles (${expBullets.length} bullets) · ${data.projects.length} projects (${projBullets.length} bullets).`,
    suggestion:
      'Add at least one role or project with 2–4 concise achievement bullets.',
    targetTab: 'experience',
  });

  // 6. Action verbs
  const verbHits = allBullets.filter(bulletStartsWithActionVerb).length;
  const verbRatio = allBullets.length === 0 ? 0 : verbHits / allBullets.length;
  checks.push({
    id: 'action-verbs',
    title: 'Bullets open with strong action verbs',
    status:
      allBullets.length > 0 && verbRatio >= 0.7
        ? 'pass'
        : verbRatio >= 0.4
          ? 'warn'
          : 'fail',
    detail:
      allBullets.length === 0
        ? 'Add experience or project bullets to evaluate phrasing.'
        : `${verbHits} of ${allBullets.length} bullets start with a clear action verb.`,
    suggestion:
      'Start bullets with verbs like Built, Designed, Reduced, Launched, or Automated.',
    targetTab: 'experience',
  });

  // 7. Quantified impact
  const metricHits = allBullets.filter(bulletHasMetric).length;
  checks.push({
    id: 'metrics',
    title: 'Quantified results & impact',
    status: metricHits >= 2 ? 'pass' : metricHits === 1 ? 'warn' : 'fail',
    detail:
      allBullets.length === 0
        ? 'No achievement bullets entered yet.'
        : `${metricHits} of ${allBullets.length} bullets include measurable numbers.`,
    suggestion:
      'Add real metrics such as %, time saved, user count, or shipped deliverables.',
    targetTab: 'experience',
  });

  // 8. Education
  const hasEdu =
    data.education.length >= 1 &&
    Boolean(data.education[0].degree.trim()) &&
    Boolean(data.education[0].institution.trim());
  checks.push({
    id: 'education',
    title: 'Education credentials listed',
    status: hasEdu ? 'pass' : data.education.length > 0 ? 'warn' : 'fail',
    detail: hasEdu
      ? `${data.education[0].degree} — ${data.education[0].institution}`
      : 'No complete education entry found.',
    suggestion: 'Add your degree, institution name, and graduation year.',
    targetTab: 'education',
  });

  // 9. Document length & parser safety
  checks.push({
    id: 'length',
    title: 'Optimal ATS word count & clean single-column structure',
    status:
      wordCount >= 220 && wordCount <= 900
        ? 'pass'
        : wordCount >= 120
          ? 'warn'
          : 'fail',
    detail: `${wordCount} total words. Output uses a single-column semantic layout with standard headings and zero embedded tables or text images.`,
    suggestion:
      wordCount > 900
        ? 'Trim older or less relevant bullets to keep the resume concise.'
        : 'Add more role details and skills to reach the 250–750 word sweet spot.',
    targetTab: 'experience',
  });

  const points = checks.reduce((sum, c) => {
    if (c.status === 'pass') return sum + 1;
    if (c.status === 'warn') return sum + 0.5;
    return sum;
  }, 0);

  const passedCount = checks.filter((c) => c.status === 'pass').length;
  const score = Math.round((points / checks.length) * 100);
  const keywordMatch = computeKeywordMatch(data, data.jobDescription);

  return {
    score,
    passedCount,
    totalCount: checks.length,
    wordCount,
    checks,
    keywordMatch,
  };
}
