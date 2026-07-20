#!/usr/bin/env node
/**
 * sync-content.js
 * Copies workspace markdown files into content/ directory for static build.
 * Run before `next build`.
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const WORKSPACE = '/root/.openclaw/workspace';
const CONTENT_DIR = path.join(__dirname, '..', 'content');

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function copyFiles(srcGlob, destDir, label) {
  ensureDir(destDir);
  let count = 0;
  try {
    const files = execSync(`ls ${srcGlob} 2>/dev/null || true`, { encoding: 'utf8' })
      .trim().split('\n').filter(f => f && f.endsWith('.md'));
    for (const file of files) {
      if (fs.existsSync(file)) {
        const dest = path.join(destDir, path.basename(file));
        fs.copyFileSync(file, dest);
        count++;
      }
    }
  } catch (e) {
    // ignore glob failures
  }
  console.log(`[sync] ${label}: ${count} files → ${destDir}`);
  return count;
}

console.log('=== Syncing workspace content ===');

// Blogs
copyFiles(`${WORKSPACE}/marketing/blog-*.md`, `${CONTENT_DIR}/blogs`, 'blogs');

// Strategy files — top-level marketing/ dir
const strategyFiles = [
  `${WORKSPACE}/marketing/STH-Marketing-Strategy-*.md`,
  `${WORKSPACE}/marketing/STL-Marketing-Strategy-*.md`,
  `${WORKSPACE}/marketing/STL-Marketing-Plan-*.md`,
  `${WORKSPACE}/marketing/full-marketing-plan-*.md`,
  `${WORKSPACE}/marketing/jerry-personal-brand-*.md`,
  `${WORKSPACE}/marketing/market-review-*.md`,
];
for (const glob of strategyFiles) {
  copyFiles(glob, `${CONTENT_DIR}/strategy`, 'strategy');
}

// Strategy subdir (Deep-Research, case rulings, etc.)
copyFiles(`${WORKSPACE}/marketing/strategy/*.md`, `${CONTENT_DIR}/strategy`, 'strategy/subdir');

// Case rulings subdir
copyFiles(`${WORKSPACE}/marketing/strategy/case-rulings/*.md`, `${CONTENT_DIR}/strategy`, 'case-rulings');

// Other marketing (non-blog, non-strategy)
const allMarketing = execSync(`ls ${WORKSPACE}/marketing/*.md 2>/dev/null || true`, { encoding: 'utf8' })
  .trim().split('\n').filter(f => f && f.endsWith('.md'));

const blogPrefixes = ['blog-', 'blog-01', 'blog-02'];
const strategyPatterns = [
  'STH-Marketing-Strategy', 'STL-Marketing-Strategy', 'STL-Marketing-Plan',
  'full-marketing-plan', 'jerry-personal-brand', 'market-review'
];

const marketingFiles = allMarketing.filter(f => {
  const base = path.basename(f);
  const isBlog = base.startsWith('blog-');
  const isStrategy = strategyPatterns.some(p => base.includes(p));
  return !isBlog && !isStrategy;
});

ensureDir(`${CONTENT_DIR}/marketing`);
let mktCount = 0;
for (const f of marketingFiles) {
  if (fs.existsSync(f)) {
    fs.copyFileSync(f, `${CONTENT_DIR}/marketing/${path.basename(f)}`);
    mktCount++;
  }
}
console.log(`[sync] marketing: ${mktCount} files → ${CONTENT_DIR}/marketing`);

// Audits
copyFiles(`${WORKSPACE}/audits/*.md`, `${CONTENT_DIR}/audits`, 'audits');

// Memory
ensureDir(`${CONTENT_DIR}/memory`);
const memFiles = [
  `${WORKSPACE}/memory/current.md`,
  `${WORKSPACE}/MEMORY.md`,
];
let memCount = 0;
for (const f of memFiles) {
  if (fs.existsSync(f)) {
    fs.copyFileSync(f, `${CONTENT_DIR}/memory/${path.basename(f)}`);
    memCount++;
  }
}
console.log(`[sync] memory: ${memCount} files → ${CONTENT_DIR}/memory`);

console.log('=== Sync complete ===');
