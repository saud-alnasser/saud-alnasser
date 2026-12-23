// The record as threads and bands. A thread is a technology or a practice the
// record names; a band is a project, or the self-study at the foot of the
// cloth. Everything here is read from the content: the skill groups give a
// thread its dye and its place, and the projects say where it surfaces.

import { getCollection, getEntry } from 'astro:content';
import { slug } from './motifs';
import { byOrderThenName, byOrderThenStartDescending } from './order';
import { isShown } from './shown';

// One dye for each skill group. Colour on the site means this and nothing else.
export const dyes: Record<string, string> = {
  'programming-languages': 'madder',
  'web-and-desktop-applications': 'saffron',
  databases: 'indigo',
  'language-implementation': 'henna-leaf',
  'tools-and-practices': 'wool',
  'game-development': 'rose',
};

// Where a technology goes that a project names and no skill group lists. One
// with no line here goes with the tools.
const unlisted: Record<string, string> = {
  Supabase: 'databases',
  npm: 'tools-and-practices',
  Markdown: 'tools-and-practices',
};

export interface Thread {
  slug: string;
  name: string;
  group: string;
  dye: string;
  works: string[];
  study: boolean;
}

export async function weave() {
  const groups = (await getCollection('skills')).sort((a, b) => byOrderThenName(a.data, b.data));
  const projects = (await getCollection('projects', ({ data }) => isShown(data))).sort((a, b) =>
    byOrderThenStartDescending(a.data, b.data),
  );
  const study = new Set((await getEntry('selfStudy', 'selfStudy'))!.data.topics.map((topic) => topic.en.toLowerCase()));

  // Where a skill no project lists shows all the same, as its group records it.
  const backing = new Map(groups.flatMap(({ data }) => Object.entries(data.backing ?? {}).map(([name, { by }]) => [name, by] as const)));

  const names = new Map<string, string>();
  for (const group of groups) for (const keyword of group.data.keywords) if (!names.has(keyword)) names.set(keyword, group.id);
  for (const project of projects)
    for (const technology of project.data.technologies)
      if (!names.has(technology)) names.set(technology, unlisted[technology] ?? 'tools-and-practices');

  const threads: Thread[] = groups.flatMap((group) =>
    [...names]
      .filter(([, id]) => id === group.id)
      .map(([name]) => ({
        slug: slug(name),
        name,
        group: group.id,
        dye: dyes[group.id] ?? 'wool',
        works: projects
          .filter(({ id, data }) => data.technologies.includes(name) || backing.get(name)?.includes(`projects/${id}`))
          .map(({ id }) => id),
        study: study.has(name.toLowerCase()),
      })),
  );

  return { groups, projects, threads, of: (id: string) => threads.filter((thread) => thread.works.includes(id)) };
}

// What a band's tag says: a project's own abbreviation where its name gives
// one in brackets, and its name otherwise.
export const tagName = (name: string) => name.match(/\(([A-Z]{2,})\)$/)?.[1] ?? name;

// Where a band leads. The self-study is a band like any other, so a picked
// thread that runs through it says so.
export const anchor = (id: string) => `#project-${id}`;
export const selfStudy = { id: 'self-study', href: '#courses' };
