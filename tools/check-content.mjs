import { readFileSync, readdirSync, statSync } from 'node:fs';
import { resolve, relative, dirname, extname } from 'node:path';
import assert from 'node:assert/strict';

const root = resolve(import.meta.dirname, '..');
const read = path => readFileSync(resolve(root, path), 'utf8');
const data = JSON.parse(read('data/projects.json'));
const pkg = JSON.parse(read('package.json'));
const expected = ['world_models', 'ecg', 'satellite', 'aircraft', 'waste', 'rainfall'];
const required = ['id','review_order','title','repository_url','domain','technical_stack','role','final_status','final_strengthening','evidence_artifacts','safe_claims','unsafe_claims','cv_positioning','next_phase','future_only_extensions','source_confidence','source_revision','brief_path','summary','primary_contributions','availability','limitation','visual','metrics','links'];
const report = { projects: 0, capabilityGroups: 0, areas: 0, localLinks: 0, sourceLinks: 0, metrics: 0, svgFiles: 0, markdownFiles: 0 };
const files = [];
function walk(path = '') {
  for (const item of readdirSync(resolve(root, path))) {
    if (['node_modules','dist','.git'].includes(item)) continue;
    const rel = path ? `${path}/${item}` : item;
    const info = statSync(resolve(root, rel));
    if (info.isDirectory()) walk(rel); else files.push(rel);
  }
}
walk();
assert.equal(new Set(files.map(path => path.toLowerCase())).size, files.length, 'Case-colliding files');
const fileSet = new Set(files);
const headings = new Map();
function anchors(path) {
  if (!headings.has(path)) {
    const source = read(path); const count = new Map(); const values = new Set();
    for (const match of source.matchAll(/^#{1,6}\s+(.+)$/gm)) {
      let slug = match[1].replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/ /g, '-');
      const n = count.get(slug) ?? 0; count.set(slug, n + 1); if (n) slug += `-${n}`; values.add(slug);
    }
    for (const match of source.matchAll(/\bid=["']([^"']+)["']/g)) values.add(match[1]);
    headings.set(path, values);
  }
  return headings.get(path);
}
function checkUrl(value, context) {
  assert.equal(typeof value, 'string', `${context}: link must be a string`);
  assert(value.trim() && !/^\s*(javascript|data):/i.test(value), `${context}: unsafe or empty URL`);
  if (value.startsWith('https://')) {
    const url = new URL(value); assert(!url.username && !url.password, `${context}: embedded credentials`); report.sourceLinks++; return;
  }
  assert(!/^[a-z]+:/i.test(value), `${context}: unsupported URL scheme`);
  const [target, fragment] = value.split('#');
  const clean = relative(root, resolve(root, dirname(context), decodeURIComponent(target || ''))).replaceAll('\\', '/');
  if (!target) { assert(anchors(context).has(fragment), `${context}: missing #${fragment}`); return; }
  assert(!clean.startsWith('../') && fileSet.has(clean), `${context}: missing exact-case target ${value}`);
  if (fragment && extname(clean) === '.md') assert(anchors(clean).has(fragment), `${context}: missing anchor ${value}`);
  report.localLinks++;
}
assert.deepEqual(data.projects.map(project => project.id), expected, 'Exactly six stable project IDs, in prescribed order');
assert.equal(data.profile.name, 'Mohamad Sabbagh');
assert.equal(data.profile.status, 'Computer Science undergraduate');
assert.equal(pkg.version, '1.0.0');
assert.equal(read('.nvmrc').trim(), '24.23.0');
assert(read('.replit').includes('nodejs-24'), 'Hosting must select supported Node24');
assert(/^24\./.test(process.versions.node), 'Use the tested Node24 LTS line');
assert(Number(process.versions.node.split('.')[1]) >= 23, 'Use Node24.23.0 or later within24');
const metricIds = new Set();
for (const [index, project] of data.projects.entries()) {
  for (const key of required) assert(key in project, `${project.id}: missing field ${key}`);
  assert.equal(project.review_order, index + 1);
  assert(/^[0-9a-f]{40}$/.test(project.source_revision), `${project.id}: source revision`);
  assert(fileSet.has(project.brief_path), `${project.id}: missing brief`);
  const brief = read(project.brief_path);
  for (const heading of ['Research problem','System and methods','Selected contributions','Findings and evidence','Reproducibility and access','Limitations','Research directions']) assert(brief.includes(`## ${heading}`), `${project.id}: missing brief heading ${heading}`);
  assert(brief.includes(project.source_revision)); assert(brief.includes(project.title));
  assert(project.primary_contributions.length >= 4); assert(project.methods.length >= 2);
  assert(fileSet.has(`public/${project.visual.path}`), `${project.id}: missing visual`); assert(project.visual.alt.length >= 30);
  assert(project.summary.length >= 100 && project.limitation.length >= 40, `${project.id}: substantive visible copy`);
  checkUrl(project.repository_url, 'data/projects.json');
  for (const item of project.evidence_links) {
    checkUrl(item.url, 'data/projects.json');
    assert(item.url.includes(`/${project.source_revision}/`), `${project.id}: evidence must be immutable`);
  }
  for (const metric of project.metrics) {
    assert(!metricIds.has(metric.id)); metricIds.add(metric.id);
    for (const key of ['value','label','scope','evidence_url','kind']) assert(metric[key], `${metric.id}: missing ${key}`);
    checkUrl(metric.evidence_url, 'data/projects.json');
    assert(brief.includes(metric.value) || (project.id === 'world_models' && metric.value === '2.23M'), `${metric.id}: brief and data differ`);
    report.metrics++;
  }
  report.projects++;
}
assert.equal(data.capability_groups.length, 4);
for (const group of data.capability_groups) {
  assert.equal(group.areas.length, 2); assert(group.projects.length >= 2);
  for (const id of group.projects) assert(expected.includes(id));
  checkUrl(group.evidence_url, 'data/projects.json'); report.areas += group.areas.length; report.capabilityGroups++;
}
assert.equal(new Set(data.capability_groups.flatMap(group => group.areas)).size, 8);
const readme = read('README.md');
let position = -1;
for (const project of data.projects) {
  const next = readme.indexOf(project.title); assert(next > position, `${project.id}: README title/order drift`); position = next;
}
assert(readme.includes('60.24%') && readme.includes('16,384') && readme.includes('79% → 83%'));
assert(readme.includes('exposed TRAIN') && readme.includes('was not adopted'));
const app = read('src/App.tsx');
assert(!/const\s+PROJECTS\s*=/.test(app), 'Do not hard-code a second project record');
assert(!app.includes('dangerouslySetInnerHTML'), 'No unsafe imported markup');
assert(read('src/content.ts').includes("import source from '../data/projects.json'"));
// Minimal RFC4180 reader for the finite generated evidence table. It preserves
// quoted commas/newlines and never evaluates imported content.
function parseCsv(source) {
  const rows = []; let row = [], cell = '', quoted = false;
  for (let i = 0; i < source.length; i++) {
    const c = source[i];
    if (c === '"') { if (quoted && source[i + 1] === '"') { cell += '"'; i++; } else quoted = !quoted; }
    else if (c === ',' && !quoted) { row.push(cell); cell = ''; }
    else if (c === '\n' && !quoted) { row.push(cell.replace(/\r$/, '')); rows.push(row); row = []; cell = ''; }
    else cell += c;
  }
  assert(!quoted, 'Unclosed CSV quote'); if (cell || row.length) { row.push(cell); rows.push(row); }
  const [header, ...body] = rows;
  return body.filter(r => r.some(Boolean)).map(r => { assert.equal(r.length, header.length, 'CSV column mismatch'); return Object.fromEntries(header.map((name, i) => [name, r[i]])); });
}
const claims = parseCsv(read('docs/EVIDENCE_REGISTER.csv'));
assert.equal(new Set(claims.map(c => c.id)).size, claims.length, 'Unique claim identities');
for (const claim of claims) {
  const project = data.projects.find(p => p.id === claim.project); assert(project, `Claim project ${claim.project}`);
  for (const field of ['claim','evidence_kind','value','unit','support','split_exposure','source_revision','source_path','source_symbol_or_row','source_url','access_license','limitation','verified_date','verification_status','display_destinations']) assert(claim[field], `${claim.id}: ${field}`);
  assert.equal(claim.source_revision, project.source_revision); checkUrl(claim.source_url, 'docs/EVIDENCE_REGISTER.csv');
}
for (const project of data.projects) for (const metric of project.metrics) assert.equal(claims.find(c => c.id === metric.id)?.value, metric.value, `${metric.id}: evidence table drift`);
assert.equal(claims.filter(c => /^CAP-\d\d$/.test(c.id)).length, 21);
report.evidenceRows = claims.length;
for (const path of files.filter(path => path.endsWith('.md'))) {
  const source = read(path).replace(/```[\s\S]*?```/g, '');
  for (const match of source.matchAll(/!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) checkUrl(match[1], path);
  report.markdownFiles++;
}
for (const path of files.filter(path => path.endsWith('.svg'))) {
  const source = read(path);
  assert(!/<script\b|\bon[a-z]+\s*=|<foreignObject\b|(?:href|src)\s*=\s*["'](?:https?:|data:|javascript:)/i.test(source), `${path}: executable or external SVG content`);
  assert(source.includes('<svg')); report.svgFiles++;
}
for (const path of files) assert(!/(?:^|\/)(?:\.env(?:\..*)?|credentials|private_backup|authorization|node_modules|__pycache__)(?:\/|$)/i.test(path), `Private/unintended path ${path}`);
console.log(JSON.stringify({ status: 'PASS', scope: 'Deterministic project/document/link/claim source integrity; no network or scientific execution', ...report }, null, 2));
