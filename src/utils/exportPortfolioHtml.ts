import {BuilderData} from '../types/builder';
import {PORTFOLIO_ACCENTS} from '../data/sampleBuilderData';

function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizeUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '#';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function safeImageSrc(raw: string | undefined): string {
  if (!raw) return '';
  if (/^data:image\/(png|jpeg|jpg|webp|gif);base64,/i.test(raw)) return raw;
  if (/^https?:\/\//i.test(raw)) return raw;
  return '';
}

export function buildStandalonePortfolioHtml(data: BuilderData): string {
  const accent =
    PORTFOLIO_ACCENTS.find((p) => p.id === data.portfolioAccent) ||
    PORTFOLIO_ACCENTS[0];

  const name = data.basics.fullName.trim() || 'Your Name';
  const title = data.basics.targetTitle.trim() || 'Professional Portfolio';
  const layout = data.portfolioLayout || 'editorial';
  const photoSrc = safeImageSrc(data.basics.photoUrl);

  const contactLinks = [
    data.basics.email
      ? `<a href="mailto:${esc(data.basics.email)}">${esc(data.basics.email)}</a>`
      : '',
    data.basics.linkedin
      ? `<a href="${esc(normalizeUrl(data.basics.linkedin))}" target="_blank" rel="noopener noreferrer">LinkedIn</a>`
      : '',
    data.basics.github
      ? `<a href="${esc(normalizeUrl(data.basics.github))}" target="_blank" rel="noopener noreferrer">GitHub</a>`
      : '',
    data.basics.website
      ? `<a href="${esc(normalizeUrl(data.basics.website))}" target="_blank" rel="noopener noreferrer">Website</a>`
      : '',
  ]
    .filter(Boolean)
    .join('<span class="sep">&middot;</span>');

  const heroHtml =
    layout === 'editorial' && photoSrc
      ? `<div class="hero hero-split">
          <div>
            <p class="kicker">${esc(title)}${data.basics.location ? ` &middot; ${esc(data.basics.location)}` : ''}</p>
            <h1>${esc(name)}</h1>
            ${data.basics.summary ? `<p class="summary">${esc(data.basics.summary)}</p>` : ''}
            <div class="contact">${contactLinks}</div>
          </div>
          <img class="portrait" src="${esc(photoSrc)}" alt="${esc(name)}" />
        </div>`
      : `<div class="hero">
          <div class="hero-row">
            ${photoSrc ? `<img class="avatar" src="${esc(photoSrc)}" alt="${esc(name)}" />` : ''}
            <div>
              <p class="kicker">${esc(title)}${data.basics.location ? ` &middot; ${esc(data.basics.location)}` : ''}</p>
              <h1>${esc(name)}</h1>
            </div>
          </div>
          ${data.basics.summary ? `<p class="summary">${esc(data.basics.summary)}</p>` : ''}
          <div class="contact">${contactLinks}</div>
        </div>`;

  const projectsHtml = data.projects.length
    ? `<section id="projects">
        <h2>Selected Projects</h2>
        <div class="${layout === 'minimal' ? 'list-minimal' : 'grid'}">
          ${data.projects
            .map((p) => {
              const cover = safeImageSrc(p.imageUrl);
              if (layout === 'minimal') {
                return `<article class="row-minimal">
                  <div class="row-head">
                    <h3>${esc(p.title)}</h3>
                    <span class="date">${esc(p.year || '')}</span>
                  </div>
                  ${p.summary ? `<p>${esc(p.summary)}</p>` : ''}
                  <div class="meta-line">
                    ${p.tools ? `<span>${esc(p.tools)}</span>` : ''}
                    ${p.url ? `<a class="proj-link" href="${esc(normalizeUrl(p.url))}" target="_blank" rel="noopener noreferrer">View project &rarr;</a>` : ''}
                  </div>
                </article>`;
              }
              return `<article class="card">
                ${cover ? `<img class="cover" src="${esc(cover)}" alt="${esc(p.title)}" />` : ''}
                <div class="card-body">
                  <div class="meta">${esc(p.year || '')}${p.year && p.role ? ' &middot; ' : ''}${esc(p.role || '')}</div>
                  <h3>${esc(p.title)}</h3>
                  ${p.summary ? `<p>${esc(p.summary)}</p>` : ''}
                  ${p.tools ? `<p class="tools">${esc(p.tools)}</p>` : ''}
                  ${p.url ? `<a class="proj-link" href="${esc(normalizeUrl(p.url))}" target="_blank" rel="noopener noreferrer">View project &rarr;</a>` : ''}
                </div>
              </article>`;
            })
            .join('')}
        </div>
      </section>`
    : '';

  const experienceHtml = data.experience.length
    ? `<section id="experience">
        <h2>Experience</h2>
        <div class="list">
          ${data.experience
            .map(
              (exp) => `<div class="row">
                <div class="row-head">
                  <div>
                    <h3>${esc(exp.role)}</h3>
                    <div class="sub">${esc(exp.company)}${exp.location ? ` &middot; ${esc(exp.location)}` : ''}</div>
                  </div>
                  <div class="date">${esc([exp.startDate, exp.endDate].filter(Boolean).join(' – '))}</div>
                </div>
                ${
                  exp.bullets.filter((b) => b.trim()).length
                    ? `<ul>${exp.bullets
                        .filter((b) => b.trim())
                        .map((b) => `<li>${esc(b.trim())}</li>`)
                        .join('')}</ul>`
                    : ''
                }
              </div>`,
            )
            .join('')}
        </div>
      </section>`
    : '';

  const skillsHtml = data.skills.length
    ? `<section id="skills">
        <h2>Skills</h2>
        <p class="skills-line">${data.skills.map((s) => esc(s)).join(' &middot; ')}</p>
      </section>`
    : '';

  const educationHtml = data.education.length
    ? `<section id="education">
        <h2>Education</h2>
        <div class="list">
          ${data.education
            .map(
              (edu) => `<div class="row">
                <div class="row-head">
                  <div>
                    <h3>${esc(edu.degree)}</h3>
                    <div class="sub">${esc(edu.institution)}${edu.location ? ` &middot; ${esc(edu.location)}` : ''}</div>
                  </div>
                  <div class="date">${esc(edu.year)}</div>
                </div>
                ${edu.details ? `<p class="edu-detail">${esc(edu.details)}</p>` : ''}
              </div>`,
            )
            .join('')}
        </div>
      </section>`
    : '';

  const containerMax = layout === 'minimal' ? '760px' : '980px';

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(name)} — ${esc(title)}</title>
  <meta name="description" content="${esc(data.basics.summary || title)}" />
  <style>
    :root { --accent: ${accent.hex}; --bg: #fafafa; --surface: #ffffff; --text: #111113; --muted: #52525b; --border: #e4e4e7; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; background: var(--bg); color: var(--text); line-height: 1.6; }
    a { color: inherit; text-decoration: none; }
    a:hover { color: var(--accent); }
    .container { max-width: ${containerMax}; margin: 0 auto; padding: 0 24px; }
    header { border-bottom: 1px solid var(--border); background: var(--surface); }
    .nav { display: flex; justify-content: space-between; align-items: center; height: 64px; gap: 16px; }
    .brand { font-weight: 700; letter-spacing: -0.02em; }
    .nav-links { display: flex; gap: 20px; font-size: 14px; color: var(--muted); }
    .hero { padding: 64px 0 48px; border-bottom: 1px solid var(--border); }
    .hero-split { display: grid; grid-template-columns: 1.6fr 1fr; gap: 40px; align-items: center; }
    @media (max-width: 720px) { .hero-split { grid-template-columns: 1fr; } }
    .hero-row { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; }
    .avatar { width: 68px; height: 68px; border-radius: 50%; object-fit: cover; object-position: top; border: 1px solid var(--border); }
    .portrait { width: 100%; aspect-ratio: 4 / 5; border-radius: 14px; object-fit: cover; object-position: top; border: 1px solid var(--border); }
    .kicker { font-size: 14px; color: var(--muted); margin: 0 0 8px; }
    h1 { font-size: clamp(2.1rem, 4.5vw, 3.25rem); line-height: 1.08; letter-spacing: -0.03em; margin: 0; }
    .summary { max-width: 60ch; font-size: 16.5px; color: var(--muted); margin: 20px 0 24px; }
    .contact { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; font-size: 14px; font-weight: 500; }
    .sep { color: #a1a1aa; }
    section { padding: 48px 0; border-bottom: 1px solid var(--border); }
    h2 { font-size: 22px; letter-spacing: -0.02em; margin: 0 0 24px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; }
    .card { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; overflow: hidden; display: flex; flex-direction: column; }
    .cover { width: 100%; aspect-ratio: 16 / 10; object-fit: cover; display: block; }
    .card-body { padding: 22px; display: flex; flex-direction: column; gap: 10px; flex: 1; }
    .list-minimal { display: flex; flex-direction: column; }
    .row-minimal { padding: 20px 0; border-bottom: 1px solid var(--border); }
    .row-minimal:last-child { border-bottom: 0; }
    .row-minimal p { margin: 8px 0; font-size: 14px; color: var(--muted); }
    .meta-line { display: flex; flex-wrap: wrap; gap: 12px; font-size: 13px; color: var(--muted); align-items: center; }
    .meta, .date, .sub, .tools, .edu-detail { font-size: 13px; color: var(--muted); }
    .card h3, .row h3, .row-minimal h3 { margin: 0; font-size: 17px; }
    .card p { margin: 0; font-size: 14px; color: var(--muted); }
    .proj-link { margin-top: auto; padding-top: 6px; font-size: 13px; font-weight: 600; color: var(--accent); }
    .list { display: flex; flex-direction: column; gap: 26px; }
    .row-head { display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
    ul { margin: 10px 0 0; padding-left: 18px; color: var(--muted); font-size: 14px; }
    li + li { margin-top: 6px; }
    .skills-line { font-size: 15px; color: var(--text); max-width: 72ch; }
    footer { padding: 32px 0; font-size: 13px; color: var(--muted); }
  </style>
</head>
<body>
  <header>
    <div class="container nav">
      <a class="brand" href="#top">${esc(name)}</a>
      <nav class="nav-links">
        ${data.projects.length ? '<a href="#projects">Projects</a>' : ''}
        ${data.experience.length ? '<a href="#experience">Experience</a>' : ''}
        ${data.education.length ? '<a href="#education">Education</a>' : ''}
      </nav>
    </div>
  </header>
  <main id="top" class="container">
    ${heroHtml}
    ${projectsHtml}
    ${experienceHtml}
    ${skillsHtml}
    ${educationHtml}
  </main>
  <footer class="container">
    &copy; ${new Date().getFullYear()} ${esc(name)}${data.basics.email ? ` &middot; <a href="mailto:${esc(data.basics.email)}">${esc(data.basics.email)}</a>` : ''}
  </footer>
</body>
</html>`;
}
