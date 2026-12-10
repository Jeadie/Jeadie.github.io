import { execFileSync } from 'node:child_process';
import type { CollectionEntry } from 'astro:content';

type Entry = CollectionEntry<'note' | 'ideas' | 'blog' | 'pages'>;

/** Front matter title, else the body's leading `# Heading`, else the id. */
export function titleOf(entry: Entry): string {
  return entry.data.title ?? entry.body?.match(/^#\s+(.+)$/m)?.[1].trim() ?? entry.id;
}

/** Date of the last content edit, ignoring renames. CI needs full history. */
export function updatedOf(entry: Entry): Date | undefined {
  if (!entry.filePath) return undefined;
  try {
    const out = execFileSync('git', ['log', '-1', '--follow', '--diff-filter=AM', '--format=%cI', '--', entry.filePath], {
      encoding: 'utf8',
    }).trim();
    return out ? new Date(out) : undefined;
  } catch {
    return undefined;
  }
}

export function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
