#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

const errors = [];

function report(message) {
  errors.push(message);
}

function read(relativePath) {
  return fs.readFileSync(path.join(ROOT, relativePath), 'utf8');
}

function validateJsonFiles() {
  for (const file of ['docs/skills.json', 'docs/platforms.json', 'package.json', 'package-lock.json']) {
    try {
      JSON.parse(read(file));
    } catch (error) {
      report(`${file}: invalid JSON (${error.message}).`);
    }
  }
}

function collectMarkdownFiles(directory = ROOT) {
  const files = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    if (entry.name.startsWith('.') && entry.name !== '.github') continue;
    const absolutePath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectMarkdownFiles(absolutePath));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      files.push(absolutePath);
    }
  }
  return files;
}

function validateMarkdownFiles() {
  for (const absolutePath of collectMarkdownFiles()) {
    const relativePath = path.relative(ROOT, absolutePath);
    const lines = fs.readFileSync(absolutePath, 'utf8').split('\n');
    let fence = null;

    for (let index = 0; index < lines.length; index += 1) {
      const line = lines[index];
      const fenceMatch = line.match(/^\s{0,3}(`{3,}|~{3,})(.*)$/);
      if (fenceMatch) {
        const marker = fenceMatch[1];
        if (!fence) {
          fence = { character: marker[0], length: marker.length, line: index + 1 };
        } else if (
          marker[0] === fence.character &&
          marker.length >= fence.length &&
          fenceMatch[2].trim() === ''
        ) {
          fence = null;
        }
        continue;
      }

      if (fence) continue;

      for (const match of line.matchAll(/!?\[[^\]]*\]\(([^)]+)\)/g)) {
        let target = match[1].trim().replace(/^<|>$/g, '');
        if (!target || target.startsWith('#') || target.includes('{{')) continue;
        if (/^[a-z][a-z0-9+.-]*:/i.test(target)) continue;

        target = target.split('#', 1)[0];
        if (!target || target === 'URL') continue;

        try {
          target = decodeURIComponent(target);
        } catch {
          report(`${relativePath}:${index + 1}: invalid URL encoding in relative link '${target}'.`);
          continue;
        }

        const resolved = path.resolve(path.dirname(absolutePath), target);
        if (!fs.existsSync(resolved)) {
          report(`${relativePath}:${index + 1}: broken relative link '${target}'.`);
        }
      }
    }

    if (fence) {
      report(`${relativePath}:${fence.line}: unclosed Markdown code fence.`);
    }
  }
}

function main() {
  validateJsonFiles();
  validateMarkdownFiles();

  if (errors.length > 0) {
    console.error(`Repository validation failed:\n- ${errors.join('\n- ')}`);
    process.exit(1);
  }

  console.log('Repository JSON and Markdown checks passed.');
}

main();
