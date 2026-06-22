import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const CONTENT_DIR = path.join(process.cwd(), 'content');

export type ContentItem = {
  slug: string;
  title: string;
  filename: string;
  category: string;
  content: string;
  excerpt: string;
  wordCount: number;
  status: string;
  modifiedAt: string;
};

function prettifyTitle(filename: string): string {
  return filename
    .replace(/\.md$/, '')
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, c => c.toUpperCase())
    .replace(/\b(Sth|Stl|Il|Ny|Idor|Sop|Ugc|Ctr|Bbg)\b/g, (m) => {
      const map: Record<string, string> = {
        'Sth': 'STH', 'Stl': 'STL', 'Il': 'IL', 'Ny': 'NY',
        'Idor': 'IDOR', 'Sop': 'SOP', 'Ugc': 'UGC', 'Ctr': 'CTR',
        'Bbg': 'BBG',
      };
      return map[m] || m;
    })
    .trim();
}

function detectStatus(content: string, filename: string): string {
  if (/FINAL/i.test(filename)) return 'FINAL';
  if (/DRAFT/i.test(filename)) return 'DRAFT';
  if (/BRIEF/i.test(filename)) return 'BRIEF';
  if (/briefs/i.test(filename)) return 'BRIEF';
  if (/SOP/i.test(filename)) return 'SOP';
  if (/v\d+\b/i.test(filename)) return 'DRAFT';
  return 'DOC';
}

function safeParseContent(rawFile: string): string {
  // Some files use "--- CMS METADATA (for publisher) ---" style headers
  // that are not valid YAML frontmatter and break gray-matter.
  // Detect them and skip frontmatter parsing.
  const firstLine = rawFile.split('\n')[0] || '';
  const isValidFrontmatter = firstLine === '---';
  
  if (!isValidFrontmatter) {
    return rawFile;
  }
  
  try {
    const { content } = matter(rawFile);
    return content;
  } catch {
    return rawFile;
  }
}

function readDir(subdir: string, category: string): ContentItem[] {
  const dir = path.join(CONTENT_DIR, subdir);
  if (!fs.existsSync(dir)) return [];
  
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.md'));
  
  return files.map(filename => {
    const filepath = path.join(dir, filename);
    const rawFile = fs.readFileSync(filepath, 'utf8');
    const stat = fs.statSync(filepath);
    const content = safeParseContent(rawFile);
    
    const words = content.trim().split(/\s+/).length;
    const lines = content.trim().split('\n').slice(0, 3).join(' ').replace(/^#+\s*/gm, '');
    const excerpt = lines.substring(0, 200) + (lines.length > 200 ? '...' : '');
    
    return {
      slug: filename.replace(/\.md$/, ''),
      title: prettifyTitle(filename),
      filename,
      category,
      content: rawFile,
      excerpt,
      wordCount: words,
      status: detectStatus(rawFile, filename),
      modifiedAt: stat.mtime.toISOString().split('T')[0],
    };
  }).sort((a, b) => b.modifiedAt.localeCompare(a.modifiedAt));
}

export function getBlogs(): ContentItem[] {
  return readDir('blogs', 'Blog');
}

export function getMarketing(): ContentItem[] {
  return readDir('marketing', 'Marketing');
}

export function getStrategy(): ContentItem[] {
  return readDir('strategy', 'Strategy');
}

export function getAudits(): ContentItem[] {
  return readDir('audits', 'Audit');
}

export function getMemory(): ContentItem[] {
  return readDir('memory', 'Memory');
}

export function getAllItems(): ContentItem[] {
  return [
    ...getBlogs(),
    ...getMarketing(),
    ...getStrategy(),
    ...getAudits(),
    ...getMemory(),
  ];
}

export function getRecentItems(n = 5): ContentItem[] {
  return getAllItems()
    .sort((a, b) => b.modifiedAt.localeCompare(a.modifiedAt))
    .slice(0, n);
}

export function getSectionCounts() {
  return {
    blogs: getBlogs().length,
    marketing: getMarketing().length,
    strategy: getStrategy().length,
    audits: getAudits().length,
    memory: getMemory().length,
  };
}
