// Shared markup for the start page. Used by scripts/update-profile-data.mjs (static
// snapshots in index.html) and by the browser (refresh from data/profile.json).
export const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));
const safeUrl = value => /^https:\/\//i.test(value || '') ? escapeHtml(value) : '#';

const ICON_OUT = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>';
const ICON_STAR = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z"/></svg>';
// Pen loops for the pinned cells: three hand-drawn variants, so neighbours do not repeat.
const RINGS = [
  { d: 'M3 34C2 22 2 12 3 8c1-4 4-5 10-5 25-1 55-2 78 0 5 0 6 3 6 8 1 12 1 26 0 38 0 5-2 7-8 7-25 2-56 2-80 0-5 0-6-3-6-8-1-9-1-18 0-26', turn: -0.9 },
  { d: 'M10 4C35 2 65 2 90 3c5 0 7 3 7 8 1 12 1 25 0 37 0 5-2 8-8 8-26 2-55 2-79 0-5 0-7-3-7-8-1-12-1-25 0-37 0-5 2-8 8-8 6-1 12-1 18-1', turn: 0.7 },
  { d: 'M97 30C98 22 98 14 97 10c-1-5-3-7-9-7C62 2 36 2 11 3 6 3 3 5 3 10c-1 12-1 26 0 38 0 5 3 8 8 8 26 2 54 2 78 0 5 0 7-3 8-8 1-9 1-18 0-27', turn: -0.5 },
];

// Catalogue halls: every public repository belongs to exactly one.
export const HALLS = [
  { id: 'csharp', label: 'C#', test: repo => !repo.archived && repo.language === 'C#' },
  { id: 'python', label: 'Python', test: repo => !repo.archived && repo.language === 'Python' },
  { id: 'other', label: 'Other', i18n: 'hall.other', showLanguage: true, test: repo => !repo.archived },
  { id: 'archived', label: 'Archived', i18n: 'hall.archived', showLanguage: true, test: () => true },
];

// Returns [{hall, repos}]; inside a hall the order is stars, then name.
export function catalogLayout(catalog) {
  const rest = [...(catalog || [])];
  return HALLS.map(hall => {
    const repos = rest.filter(hall.test);
    repos.forEach(repo => rest.splice(rest.indexOf(repo), 1));
    repos.sort((a, b) => (b.stars || 0) - (a.stars || 0) || a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }));
    return { hall, repos };
  }).filter(group => group.repos.length);
}

const stars = count => Number(count) > 0 ? `<span class="stars">${ICON_STAR}<span class="sr" data-i18n="stars">Stars: </span>${Number(count)}</span>` : '';
// Allow line breaks after _ and -, and inside camelCase, so long names wrap at word joints.
const breakable = name => escapeHtml(name).replace(/([_-])/g, '$1<wbr>').replace(/([a-z])([A-Z])/g, '$1<wbr>$2');

export function renderRepos(repos) {
  return (repos || []).map(repo => `<li class="pin"><h3><a href="${safeUrl(repo.url)}" rel="noopener">${breakable(repo.name)}${ICON_OUT}</a></h3><div class="meta"><span>${escapeHtml(repo.language)}</span>${stars(repo.stars)}</div><p>${escapeHtml(repo.description)}</p></li>`).join('\n');
}

export function renderCatalog(catalog, pinnedNames = []) {
  const pinned = new Set(pinnedNames);
  let ringIndex = 0;
  return catalogLayout(catalog).map(({ hall, repos }) => {
    const label = hall.i18n ? `<b data-i18n="${hall.i18n}">${escapeHtml(hall.label)}</b>` : `<b>${escapeHtml(hall.label)}</b>`;
    const head = `<div class="hall hall-${hall.id}" role="heading" aria-level="3">${label}<span>${repos.length}</span></div>`;
    const cells = repos.map(repo => {
      const isPinned = pinned.has(repo.name);
      const classes = ['cell', isPinned && 'pinned', repo.archived && 'archived'].filter(Boolean).join(' ');
      const language = hall.showLanguage && repo.language && repo.language !== 'Code' ? `<span>${escapeHtml(repo.language)}</span>` : '';
      const foot = [language, stars(repo.stars), isPinned ? '<span class="sr" data-i18n="pinned">pinned</span>' : ''].filter(Boolean).join('');
      const description = repo.description ? `<span class="desc">${escapeHtml(repo.description)}</span>` : '';
      let ring = '';
      if (isPinned) {
        const shape = RINGS[ringIndex % RINGS.length];
        ring = `<svg class="ring" style="--turn:${shape.turn}deg" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><path d="${shape.d}"/></svg>`;
        ringIndex++;
      }
      const haystack = `${repo.name} ${repo.language || ''} ${repo.description || ''}`.toLowerCase();
      return `<a class="${classes}" href="${safeUrl(repo.url)}" rel="noopener" data-name="${escapeHtml(haystack)}"><span class="name">${breakable(repo.name)}</span>${description}<span class="foot">${foot}</span>${ring}</a>`;
    }).join('');
    return head + cells;
  }).join('\n');
}

export function renderPublications(publications) {
  return (publications || []).map(pub => `<li><span class="when">${escapeHtml(pub.year || '')}</span><div><h3><a href="${safeUrl(pub.url)}" rel="noopener">${escapeHtml(pub.title)}</a></h3><p>${escapeHtml(pub.journal)}${pub.date && pub.date.length > 4 ? ` · <time datetime="${escapeHtml(pub.date)}">${escapeHtml(pub.date)}</time>` : ''}</p></div></li>`).join('\n');
}
