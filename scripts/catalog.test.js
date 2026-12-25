const assert = require('node:assert/strict');
const test = require('node:test');
const { formats, formatStars, parseCatalog, buildIndex, parseStars } = require('./catalog');
const { previousSourceUrls, lenientSourceEntries, evaluateSources, minimumStars } = require('./check-entry-stars');
const { updateStarColumn } = require('./update-stars');

const source = 'https://github.com/example/skill/tree/main/skills/tool';
const other = 'https://github.com/example/skill-pack';
const enRow = `| Tool | Single Skill | Render A \\| B with [docs](${other}). | Claude/Codex |  512  | [GitHub](${source}) |`;
const zhRow = `| 工具 | 单个 Skill | 渲染 A \\| B。 | Codex/Claude | 512 | [GitHub](${source}) |`;

function fixture(language, rows) {
  const format = formats[language];
  const sections = format.headings.flatMap(([heading], index) => [
    `### ${heading}`, `| ${format.columns.join(' | ')} |`, '| --- | --- | --- | --- | --- | --- |',
    ...(index === 0 ? rows : []), '',
  ]);
  return [`## ${format.heading}`, '', ...sections, '## Footnotes', `[reference](${other})`].join('\n');
}

test('type and use case are independent, and the platform field is explicit', () => {
  const enCollection = enRow.replace('Tool | Single Skill', 'Packs | Skills Collection').replace(source, other).replace('Claude/Codex', '—');
  const zhCollection = zhRow.replace('工具 | 单个 Skill', '工具包 | Skills 合集').replace(source, other).replace('Codex/Claude', '—');
  const index = buildIndex(parseCatalog(fixture('en', [enRow, enCollection]), 'en'), parseCatalog(fixture('zh', [zhRow, zhCollection]), 'zh'));
  assert.deepEqual(index.map(entry => [entry.category, entry.entryType, entry.platform]), [
    ['devtools', 'single-skill', 'claude/codex'], ['devtools', 'collection', 'unspecified'],
  ]);
  assert.equal(index[0].descEn, 'Render A | B with docs');
});

test('rejects malformed table headers, old list rows and duplicate sources', () => {
  const english = fixture('en', [enRow]);
  assert.throws(() => parseCatalog(english.replace('Compatible tools | Stars', 'Stars | Compatible tools'), 'en'), /expected header/);
  assert.throws(() => parseCatalog(english.replace(enRow, '- [Tool](URL) - Old row'), 'en'), /expected a catalog table row/);
  assert.throws(() => parseCatalog(fixture('en', [enRow, enRow]), 'en'), /duplicate catalog entry/);
});

test('full tool names and exact short labels produce the same bilingual index', () => {
  const english = platforms => parseCatalog(fixture('en', [enRow.replace('Claude/Codex', platforms)]), 'en');
  const chinese = platforms => parseCatalog(fixture('zh', [zhRow.replace('Codex/Claude', platforms)]), 'zh');
  assert.equal(english('Gemini')[0].platform, 'gemini');
  const index = buildIndex(english('Claude/Codex/Cursor/Gemini/Copilot/OpenCode'), chinese('OpenCode / Gemini CLI / GitHub Copilot / Cursor / OpenAI Codex / Claude Code'));
  assert.equal(index[0].platform, 'cursor/claude/copilot/codex/opencode/gemini');
  for (const invalid of ['gemini', 'Gemini API', 'Gemini/Gemini CLI', 'Claude/Claude Code', 'All/Gemini', 'OpenClaw/', 'Claude Desktop']) {
    assert.throws(() => english(invalid), /invalid compatible tools/);
  }
});

test('translations must agree on the source, use case, type, platforms and stars', () => {
  const english = parseCatalog(fixture('en', [enRow]), 'en');
  const check = markdown => buildIndex(english, parseCatalog(markdown, 'zh'));
  const chinese = fixture('zh', [zhRow]);
  assert.throws(() => check(chinese.replace(source, other)), /Missing Chinese entry/);
  assert.throws(() => check(chinese.replace(zhRow, '').replace('\n## Footnotes', `\n${zhRow}\n## Footnotes`)), /category mismatch/);
  assert.throws(() => check(chinese.replace('单个 Skill', 'Skills 合集')), /entryType mismatch/);
  assert.throws(() => check(chinese.replace('Codex/Claude', 'All')), /platform mismatch/);
  assert.throws(() => check(chinese.replace('512', '513')), /stars mismatch/);
});

test('star refresh only changes the Stars cell for the exact source repository', () => {
  for (const [language, row] of [['en', enRow], ['zh', zhRow]]) {
    const otherRow = row.replace(source, other).replace(/^\| [^|]+/, '| Other ');
    const markdown = fixture(language, [row, otherRow]).replaceAll('\n', '\r\n');
    const updated = updateStarColumn(markdown, parseCatalog(markdown, language), new Map([['example/skill', '1.2k']]), language);
    assert.equal(updated, markdown.replace(row, row.replace('512', '1.2k')));
  }
});

test('a format-only migration does not count existing URLs as new submissions', () => {
  const legacy = `## Development Tools\n\n- [Tool](${source}) - 512 ⭐ - Example.`;
  assert.deepEqual(previousSourceUrls(legacy), previousSourceUrls(fixture('en', [enRow])));
  const historical = fixture('en', [enRow]).replaceAll('Compatible tools | Stars', 'Platforms | Stars');
  assert.deepEqual(previousSourceUrls(historical), new Set([source]));
  assert.throws(() => parseCatalog(historical, 'en'), /expected header/);
  assert.throws(() => previousSourceUrls(historical.replace('Platforms | Stars', 'Stars | Platforms')), /expected header/);
});

test('star values format and parse consistently', () => {
  assert.equal(formatStars(0), '0');
  assert.equal(formatStars(512), '512');
  assert.equal(formatStars(999), '999');
  assert.equal(formatStars(1000), '1.0k');
  assert.equal(formatStars(1234), '1.2k');
  assert.equal(parseStars('0'), 0);
  assert.equal(parseStars('512'), 512);
  assert.equal(parseStars('1.2k'), 1200);
  assert.equal(parseStars('1k'), 1000);
  assert.throws(() => parseStars('1.2m'), /Invalid Stars value/);
});

test('star gate evaluates thresholds, displayed values and unverifiable sources', () => {
  const entries = [
    { name: 'Fresh', url: 'https://github.com/example/fresh', stars: '620' },
    { name: 'Stale but honest', url: 'https://github.com/example/stale', stars: '500' },
    { name: 'Rounded', url: 'https://github.com/example/rounded', stars: '1.3k' },
    { name: 'Low', url: 'https://github.com/example/low', stars: '0' },
    { name: 'Inflated', url: 'https://github.com/example/inflated', stars: '10k' },
    { name: 'Missing', url: 'https://github.com/example/missing', stars: '600' },
    { name: 'Skill directory', url: 'https://github.com/example/missing/tree/main/skills/tool', stars: '600' },
    { name: 'Bad stars cell', url: 'https://github.com/example/badcell', stars: '' },
  ];
  const counts = {
    'example/fresh': 620,
    'example/stale': 620,
    'example/rounded': 1250,
    'example/low': 0,
    'example/inflated': 6000,
    'example/badcell': 700,
  };
  const results = evaluateSources(entries, repository => {
    if (!(repository in counts)) throw new Error('HTTP 404');
    return { visibility: 'public', stargazers_count: counts[repository] };
  });
  assert.deepEqual(results.map(result => result.status), [
    'ok', 'ok', 'ok', 'below-threshold', 'stars-mismatch', 'unverifiable', 'unverifiable', 'ok',
  ]);
  assert.equal(results[0].repository, 'example/fresh');
  assert.equal(results[5].stars, null);
  assert.equal(results[7].displayed, null);
  assert.equal(minimumStars, 512);
});

test('a malformed row still exposes its source to the star gate', () => {
  const broken = fixture('en', ['| Broken | Skill | Bad type. | Claude | 0 | [GitHub](https://github.com/example/broken) |']);
  assert.throws(() => parseCatalog(broken, 'en'), /valid type/);
  assert.deepEqual(lenientSourceEntries(broken), [
    { name: 'Broken', url: 'https://github.com/example/broken', stars: '0' },
  ]);
});

test('a truncated row keeps its source link from the name cell', () => {
  const truncated = fixture('en', ['| **[Truncated](https://github.com/example/truncated)** | Only a description. |']);
  assert.throws(() => parseCatalog(truncated, 'en'), /expected 6 columns/);
  assert.deepEqual(lenientSourceEntries(truncated), [
    { name: 'Truncated', url: 'https://github.com/example/truncated', stars: '' },
  ]);
});

test('a legacy bullet row still exposes its source to the star gate', () => {
  const legacy = `## Skills by Use Case\n\n### Development and Testing\n\n- **[Legacy](https://github.com/example/legacy/tree/main/skill)** - Old catalog format\n\n### Tasks and Productivity\n### Deployment and Operations\n### Data Processing\n### Writing\n### Design`;
  assert.deepEqual(lenientSourceEntries(legacy), [
    { name: 'Legacy', url: 'https://github.com/example/legacy/tree/main/skill', stars: '' },
  ]);
});
