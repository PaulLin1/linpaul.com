import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import FolderListItem from './folder-list-item';

export interface Project {
  slug: string;
  title: string;
  date: string; // "YYYY-MM-DD" or "YYYY"
  description: string;
  tagline?: string;
  index?: number;
  subProjects: Project[];
}

// Every content/<section>/<slug>/writeup.md, with nested slugs as subProjects.
async function readProjects(dir: string, prefix = ''): Promise<Project[]> {
  const projects: Project[] = [];

  for (const folder of await readdir(dir, { withFileTypes: true })) {
    if (!folder.isDirectory()) continue;
    const folderPath = path.join(dir, folder.name);
    const slug = prefix + folder.name;

    let data;
    try {
      data = matter(await readFile(path.join(folderPath, 'writeup.md'), 'utf8')).data;
    } catch {
      continue; // folder without a writeup
    }

    projects.push({
      slug,
      title: data.title,
      date: String(data.date ?? ''),
      description: String(data.description ?? ''),
      ...(data.tagline && { tagline: String(data.tagline) }),
      index: data.index,
      subProjects: await readProjects(folderPath, `${slug}/`),
    });
  }

  // By index first, then newest first.
  return projects.sort(
    (a, b) => (a.index ?? Infinity) - (b.index ?? Infinity) || b.date.localeCompare(a.date),
  );
}

export async function fetchProjects(section: string) {
  'use cache';
  // Statically scope the path to content/ so the build doesn't trace the whole project.
  return readProjects(path.join(process.cwd(), 'content', section));
}

export default async function FolderList({ directory }: { directory: string }) {
  const projects = await fetchProjects(directory.replace(/^content\//, ''));

  return (
    <ul className="list-none flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto pl-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {projects.map((project) => (
        <FolderListItem key={project.slug} project={project} directory={directory} />
      ))}
    </ul>
  );
}
