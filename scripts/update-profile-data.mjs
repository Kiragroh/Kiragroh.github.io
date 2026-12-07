#!/usr/bin/env node
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { pinnedNamesFromHtml, selectPinned, normalizeRepo, normalizeWorks } from './profile-data.mjs';
import { renderRepos, renderCatalog, renderPublications } from '../profile-view.mjs';

const GITHUB_USER = 'Kiragroh';
const ORCID = '0000-0002-6909-811X';
const root = new URL('..', import.meta.url);

async function get(url, accept = 'application/json') {
  const response = await fetch(url, {
    headers: { 'User-Agent': 'Kiragroh.github.io profile updater', Accept: accept },
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}: ${url}`);
  return accept === 'application/json' ? response.json() : response.text();
}

async function getRepos() {
  const repos = [];
  for (let page = 1; ; page++) {
    const batch = await get(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&page=${page}&sort=updated`);
    repos.push(...batch);
    if (batch.length < 100) return repos;
  }
}

function replaceSnapshot(html, id, content) {
  const start = `<!-- ${id}:start -->`;
  const end = `<!-- ${id}:end -->`;
  if (!html.includes(start) || !html.includes(end)) throw new Error(`Missing static snapshot marker: ${id}`);
  return html.replace(new RegExp(`${start}[\\s\\S]*?${end}`), () => `${start}\n${content}\n${end}`);
}

async function main() {
  const [reposRaw, worksRaw, profileHtml, oldData, originalHtml] = await Promise.all([
    getRepos(),
    get(`https://pub.orcid.org/v3.0/${ORCID}/works`),
    get(`https://github.com/${GITHUB_USER}`, 'text/html'),
    readFile(new URL('data/profile.json', root), 'utf8').then(JSON.parse),
    readFile(new URL('index.html', root), 'utf8'),
  ]);
  const repositories = selectPinned(reposRaw, pinnedNamesFromHtml(profileHtml));
  // The catalogue lists every public repository that is not a fork.
  const catalog = reposRaw.filter(repo => !repo.fork).map(normalizeRepo);
  const works = normalizeWorks(worksRaw, ORCID);
  if (!works.length) throw new Error('ORCID returned no works; keeping the previous snapshot.');
  const data = {
    generatedAt: new Date().toISOString(),
    profile: { ...oldData.profile, avatar: 'assets/github-avatar.png' },
    metrics: { publicRepositories: catalog.length, selectedRepositories: repositories.length, orcidWorks: worksRaw.group.length },
    repositories, catalog, publications: works.slice(0, 6),
  };
  let html = replaceSnapshot(originalHtml, 'pinned-repos', renderRepos(repositories));
  html = replaceSnapshot(html, 'catalog', renderCatalog(catalog, repositories.map(repo => repo.name)));
  html = replaceSnapshot(html, 'publications', renderPublications(data.publications));
  // Numbers that appear in running text carry a data-count attribute.
  const counts = { repos: data.metrics.publicRepositories, pinned: repositories.length, works: data.metrics.orcidWorks, updated: data.generatedAt.slice(0, 10) };
  for (const [key, value] of Object.entries(counts)) {
    html = html.replace(new RegExp(`(<(b|time) data-count="${key}"[^>]*>)[^<]*`, 'g'), `$1${value}`);
  }
  await mkdir(new URL('data/', root), { recursive: true });
  await writeFile(new URL('data/profile.json', root), `${JSON.stringify(data, null, 2)}\n`, 'utf8');
  await writeFile(new URL('index.html', root), html, 'utf8');
  console.log(`Updated ${repositories.length} pins, ${catalog.length} catalogue entries and ${data.publications.length} publications (${worksRaw.group.length} ORCID groups).`);
  console.log(`Pins: ${repositories.map(repo => repo.name).join(', ')}`);
}

main().catch(error => { console.error(error); process.exitCode = 1; });
