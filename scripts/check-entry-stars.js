#!/usr/bin/env node

const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const { formats, formatStars, parseCatalog, parseStars, sourceRepository, splitTableLine } = require('./catalog');

const root = path.resolve(__dirname, '..');
const minimumStars = 512;
// The Stars column is compact ("1.2k") and refreshed weekly, so allow rounding
// slack when the displayed value is slightly above the live count.
const starsTolerance = 50;
const commentMarker = '<!-- entry-star-gate -->';

function previousSourceUrls(markdown) {
  if (markdown.split(/\r?\n/).includes(`## ${formats.en.heading}`)) {
    return new Set(parseCatalog(markdown, 'en', { allowLegacyHeader: true }).map(entry => entry.url));
  }
  return new Set(Array.from(markdown.matchAll(/^- \[[^\]]+\]\((https:\/\/github\.com\/[^)\s]+)\) - /gm), match => match[1].replace(/\/$/, '')));
}

function githubSource(cell) {
  const match = /\[[^\]]+\]\((https:\/\/github\.com\/[^)\s]+)\)/.exec(cell);
  if (!match) return null;
  const url = match[1].replace(/\/$/, '');
  try {
    sourceRepository(url);
    return url;
  } catch {
    return null;
  }
}

function bulletSourceEntry(line) {
  const match = /^-\s+\*{0,2}\[([^\]]+)\]\((https:\/\/github\.com\/[^)\s]+)\)\*{0,2}(?:\s+-\s+.*)?$/.exec(line.trim());
  if (!match) return null;
  const url = match[2].replace(/\/$/, '');
  try {
    sourceRepository(url);
  } catch {
    return null;
  }
  return { name: match[1].trim() || url, url, stars: '' };
}

// When a row breaks the catalog format, fall back to the source link in the last
// cell, a link embedded in the name cell, or the legacy bullet form. This keeps a
// low-star submission from dodging the gate with malformed markdown.
function lenientSourceEntries(markdown) {
  const entries = [];
  for (const line of markdown.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      const cells = splitTableLine(trimmed).slice(1, -1).map(cell => cell.trim());
      if (cells.length < 2) continue;
      let url = cells.length >= 6 ? githubSource(cells[cells.length - 1]) : null;
      if (!url) url = githubSource(cells[0]);
      if (!url) continue;
      entries.push({
        name: cells[0].replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[`*]/g, '').trim() || url,
        url,
        stars: cells.length >= 5 ? cells[cells.length - 2] : '',
      });
      continue;
    }
    const bullet = bulletSourceEntry(trimmed);
    if (bullet) entries.push(bullet);
  }
  return entries;
}

function argument(name) {
  const index = process.argv.indexOf(name);
  return index === -1 ? undefined : process.argv[index + 1];
}

function flag(name) {
  return process.argv.includes(name);
}

function fetchRepositoryMetadata(repository) {
  let output;
  try {
    output = execFileSync('gh', ['api', `repos/${repository}`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  } catch (error) {
    const detail = String(error.stderr || error.message).trim().split('\n')[0].replace(/^gh:\s*/, '');
    throw new Error(detail || 'GitHub API request failed');
  }
  const metadata = JSON.parse(output);
  if (metadata.visibility !== 'public' || !Number.isSafeInteger(metadata.stargazers_count)) {
    throw new Error('not a public repository with a readable star count');
  }
  return metadata;
}

function evaluateSources(entries, resolve, minimum = minimumStars) {
  return entries.map(entry => {
    const repository = sourceRepository(entry.url);
    let displayed = null;
    try {
      displayed = parseStars(entry.stars);
    } catch {
      displayed = null;
    }
    const result = { name: entry.name, repository, url: entry.url, displayed };
    let metadata;
    try {
      metadata = resolve(repository);
    } catch (error) {
      return { ...result, stars: null, status: 'unverifiable', detail: error.message };
    }
    const stars = metadata.stargazers_count;
    if (stars < minimum) return { ...result, stars, status: 'below-threshold', detail: '' };
    if (displayed !== null && displayed - stars > starsTolerance) return { ...result, stars, status: 'stars-mismatch', detail: '' };
    return { ...result, stars, status: 'ok', detail: '' };
  });
}

function statusLabel(result, minimum) {
  switch (result.status) {
    case 'below-threshold': return `below the ${minimum}-star minimum`;
    case 'stars-mismatch': return `README lists ${formatStars(result.displayed)}, repository has ${formatStars(result.stars)}`;
    case 'unverifiable': return `could not verify: ${result.detail}`;
    default: return 'passes';
  }
}

function cell(value) {
  return String(value).replace(/\|/g, '\\|');
}

function renderComment(results, { minimum, close, error }) {
  const failures = results.filter(result => result.status !== 'ok');
  const status = error && !results.length ? 'could not run' : error || failures.length ? 'failed' : 'passed';
  const lines = [commentMarker, `### Star gate: ${status}`, ''];
  if (error) {
    lines.push(`The catalog table in \`README.md\` has a format error: ${error}`, '', 'Fix the table so the full validation can pass; the star result below comes from a lenient scan of the added rows.', '');
  }
  if (!results.length) {
    if (!error) lines.push('This PR adds no new or relinked catalog sources, so there is nothing to verify.');
    return `${lines.join('\n')}\n`;
  }

  lines.push('| Entry | Source repository | Stars | README | Result |', '| --- | --- | --- | --- | --- |');
  for (const result of results) {
    const stars = result.stars === null ? '—' : result.stars.toLocaleString('en-US');
    const displayed = result.displayed === null ? '—' : result.displayed.toLocaleString('en-US');
    lines.push(`| ${cell(result.name)} | \`${result.repository}\` | ${stars} | ${displayed} | ${statusLabel(result, minimum)} |`);
  }

  if (failures.some(result => result.status === 'below-threshold')) {
    lines.push('', `Every catalog entry must point at a public GitHub repository with at least **${minimum} stars** at review time; first-party and community submissions follow the same rule. See [CONTRIBUTING.md](https://github.com/${process.env.GITHUB_REPOSITORY || 'JackyST0/awesome-agent-skills'}/blob/main/CONTRIBUTING.md#inclusion-requirements).`);
  }
  if (failures.some(result => result.status === 'stars-mismatch')) {
    lines.push('', 'The Stars column must not claim more stars than the repository currently has. Lower values are fine and are refreshed weekly; correct the value in both `README.md` and `README_ZH.md`.');
  }
  if (failures.some(result => result.status === 'unverifiable')) {
    lines.push('', 'At least one star count could not be read. Make sure the repository is public and the source link points at a GitHub repository or skill directory.');
  }
  if (close) {
    lines.push('', 'This PR was closed automatically because a source repository is below the threshold. You are welcome to resubmit once it reaches the minimum.');
  } else if (failures.length || error) {
    lines.push('', 'The check re-runs on every push; update the PR when the sources qualify.');
  }
  return `${lines.join('\n')}\n`;
}

function main() {
  const readmePath = path.resolve(root, argument('--readme') || 'README.md');
  const jsonPath = argument('--json');
  const commentPath = argument('--comment');
  const autoClose = flag('--auto-close');

  let head;
  let entries = [];
  let previousUrls = new Set();
  let parseError;
  let baseFailed = false;

  try {
    head = fs.readFileSync(readmePath, 'utf8');
  } catch (error) {
    parseError = error.message;
  }
  if (head !== undefined) {
    try {
      entries = parseCatalog(head, 'en');
    } catch (error) {
      parseError = error.message;
      entries = lenientSourceEntries(head);
    }
  }
  if (process.env.BASE_SHA) {
    try {
      const previous = execFileSync('git', ['show', `${process.env.BASE_SHA}:README.md`], { cwd: root, encoding: 'utf8' });
      previousUrls = previousSourceUrls(previous);
    } catch (error) {
      baseFailed = true;
      parseError = parseError || `cannot read README.md at ${process.env.BASE_SHA}: ${error.message}`;
    }
  }

  const results = head !== undefined && !baseFailed
    ? evaluateSources(entries.filter(entry => !previousUrls.has(entry.url)), fetchRepositoryMetadata)
    : [];
  const failures = results.filter(result => result.status !== 'ok');
  const close = autoClose && results.some(result => result.status === 'below-threshold');
  const report = {
    minimumStars,
    checked: results.length,
    passed: !parseError && failures.length === 0,
    close,
    results,
    ...(parseError ? { error: parseError } : {}),
  };

  if (jsonPath) fs.writeFileSync(path.resolve(jsonPath), `${JSON.stringify(report, null, 2)}\n`);
  if (commentPath) fs.writeFileSync(path.resolve(commentPath), renderComment(results, { minimum: minimumStars, close, error: parseError }));

  if (parseError) {
    console.error(parseError);
    process.exitCode = 1;
    return;
  }
  if (failures.length) {
    for (const failure of failures) console.error(`${failure.repository}: ${statusLabel(failure, minimumStars)}`);
    process.exitCode = 1;
    return;
  }
  console.log(`Verified ${results.length} new source repositories against the ${minimumStars}-star minimum.`);
}

if (require.main === module) {
  try {
    main();
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = { previousSourceUrls, lenientSourceEntries, evaluateSources, minimumStars, commentMarker };
