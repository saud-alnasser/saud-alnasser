// The motifs: one small drawing for each technology, nine stitches wide and
// ten tall, the same wherever the technology is named. Each says what the
// thing does or is known by, in the way a weaver's figure does: rain for
// Drizzle, a branch and its merge for Git, a sieve for Zod. `#` is the
// thread's own dye and `o` is undyed wool.
//
// A technology with no drawing here gets one made from its name, symmetrical
// and always the same, so adding a project to the content never needs a
// drawing to come first.

import type { Localized } from './localized';

interface Motif {
  rows: string[];
  reads: Localized;
}

const m = (en: string, ar: string, rows: string): Motif => ({ rows: rows.trim().split(/\s+/), reads: { en, ar } });

export const motifs: Record<string, Motif> = {
  Rust: m('a gear', 'ترس', `
    ..#.#.#..  .#######.  ##.....##  .#.ooo.#.  ##.ooo.##
    .#.ooo.#.  ##.....##  .#######.  ..#.#.#..  .........`),
  TypeScript: m('a value inside its type', 'قيمة داخل نوعها', `
    ....#....  ...#.#...  ..#...#..  .#..o..#.  #..ooo..#
    .#..o..#.  ..#...#..  ...#.#...  ....#....  .........`),
  JavaScript: m('a loop that keeps running', 'حلقة لا تتوقف', `
    #...#...#  ##.###.##  .###.###.  ..#...#..  .........
    #...#...#  ##.###.##  .###.###.  ..#...#..  .........`),
  'C#': m('the sharp sign', 'علامة الشباك', `
    ..#...#..  ..#...#..  #########  ..#...#..  ..#.o.#..
    ..#...#..  #########  ..#...#..  ..#...#..  .........`),
  SQL: m('rows and columns', 'صفوف وأعمدة', `
    #########  #...#...#  #.o.#.o.#  #...#...#  #########
    #...#...#  #.o.#.o.#  #...#...#  #########  .........`),

  Svelte: m('one slender turn', 'انحناءة رشيقة', `
    ..#####..  .##...##.  .##......  ..####...  ...####..
    ......##.  .##...##.  ..#####..  .........  .........`),
  SvelteKit: m('the same turn, framed', 'الانحناءة نفسها في إطار', `
    #########  #.......#  #..###..#  #.#.....#  #..###..#
    #.....#.#  #..###..#  #.......#  #########  .........`),
  Tauri: m('a window with a small core', 'نافذة بقلب صغير', `
    #########  #.#.#...#  #########  #.......#  #..ooo..#
    #..ooo..#  #..ooo..#  #.......#  #########  .........`),
  'Tailwind CSS': m('wind', 'ريح', `
    ..###....  .#####..#  ##...####  #.....##.  .........
    ..###....  .#####..#  ##...####  #.....##.  .........`),
  tRPC: m('a call and its answer', 'نداء وجوابه', `
    .....#...  .....##..  ########.  .....##..  .........
    ..oo.....  .oooooooo  ..oo.....  ...o.....  .........`),
  Zod: m('a sieve', 'غربال', `
    #.#.#.#.#  .#.#.#.#.  ..#.#.#..  ...#.#...  ....#....
    ....o....  .........  ...ooo...  ..ooooo..  .........`),
  'Node.js': m('a six-sided cell', 'خلية سداسية', `
    ....#....  ..##.##..  ##.....##  #...o...#  #..ooo..#
    #...o...#  ##.....##  ..##.##..  ....#....  .........`),
  HTML: m('a tag, opened and closed', 'وسم يُفتح ويُغلق', `
    ...#.#...  ..##.##..  .##...##.  ##.....##  #...o...#
    ##.....##  .##...##.  ..##.##..  ...#.#...  .........`),
  CSS: m('sheets, cascading', 'صفحات متتالية', `
    #####....  #...#....  #.ooooo..  ###...o..  ..o.#####
    ..ooo...#  ....#...#  ....#...#  ....#####  .........`),

  PostgreSQL: m('an elephant', 'فيل', `
    ...#####.  ..#######  .########  ##o######  #.#######
    #.#######  #.##..##.  #.##..##.  ..##..##.  .........`),
  SQLite: m('a feather', 'ريشة', `
    .......##  .....####  ....###.#  ...###.##  ..###.##.
    ..##.###.  ..#.###..  .#.##....  #........  .........`),
  Turso: m('one copy, kept near everyone', 'نسخة قريبة من الجميع', `
    ...###...  ...#o#...  ...###...  ....#....  .#######.
    .#..#..#.  ###.#.###  #o#.#.#o#  ###.#.###  .........`),
  'Drizzle ORM': m('slanting rain', 'مطر مائل', `
    ..#....#.  .#....#..  #....#...  ...#....#  ..#....#.
    .#....#..  ....#....  ...#....#  ..#....#.  .........`),
  Supabase: m('a base to build on', 'قاعدة يُبنى عليها', `
    ...ooo...  ..ooooo..  .........  .#######.  .#######.
    .........  #########  #########  #########  .........`),

  Interpreters: m('a prompt and its answer', 'سؤال وجوابه', `
    ##.......  .##......  ..##.....  .##......  ##..ooooo
    .........  .#######.  .........  .#####...  .........`),
  Compilers: m('one form turned into another', 'شكل يتحول إلى آخر', `
    ....#....  ...###...  ..#####..  .#######.  ....o....
    ....o....  .###.###.  .#.#.#.#.  .###.###.  .........`),
  'Lexers and parsers': m('a tree grown from a line', 'شجرة تنمو من سطر', `
    ....#....  ....#....  ..#####..  ..#...#..  ###...###
    #.#...#.#  #.#...#.#  .........  o.o.o.o.o  .........`),

  Git: m('a branch and its merge', 'فرع ودمجه', `
    ..#......  ..#......  ..##.....  ..#.##...  ..#...#..
    ..#...#..  ..#.##...  ..##.....  ..#......  ..#......`),
  'GitHub Actions': m('run, then checked', 'تشغيل ثم تحقق', `
    ##.......  ####.....  ######...  ####.....  ##......#
    .......#.  ..#...#..  ...#.#...  ....#....  .........`),
  Docker: m('stacked containers', 'حاويات متراصة', `
    ...###...  ...#.#...  ...###...  .........  .###.###.
    .#.#.#.#.  .###.###.  .........  #########  .........`),
  Vite: m('a bolt', 'صاعقة', `
    .....##..  ....##...  ...##....  ..######.  ....##...
    ...##....  ..##.....  .##......  .#.......  .........`),
  Vitest: m('a tick for each test', 'علامة لكل اختبار', `
    ........#  .......##  #.....##.  ##...##..  .##.##...
    ..###....  ...#.....  .........  #.#.#.#.#  .........`),
  npm: m('a parcel, tied', 'طرد مربوط', `
    ...#.#...  ....#....  #########  #...#...#  #...#...#
    #########  #...#...#  #...#...#  #########  .........`),
  Markdown: m('a heading and its lines', 'عنوان وأسطره', `
    #######..  #######..  .........  #########  .........
    ######...  .........  ########.  .........  .........`),

  Bevy: m('a bird in flight', 'طائر محلّق', `
    #.......#  ##.....##  .##.#.##.  .#######.  ..#####..
    ....#....  ...#.#...  .........  .........  .........`),
};

export const motifWidth = 9;
export const motifHeight = 10;

function made(name: string): string[] {
  let hash = 2166136261;
  const next = () => {
    hash = Math.imul(hash ^ (hash >>> 13), 16777619) >>> 0;
    return hash / 4294967296;
  };
  for (const letter of name) hash = Math.imul(hash ^ letter.codePointAt(0)!, 16777619) >>> 0;
  const half = Array.from({ length: 5 }, () => Array.from({ length: 5 }, () => next() > 0.45));
  const rows = Array.from({ length: 9 }, (_, y) =>
    Array.from({ length: 9 }, (_, x) => (half[y < 5 ? y : 8 - y]![x < 5 ? x : 8 - x] ? '#' : '.')).join(''),
  );
  return [...rows, '.........'];
}

export function motifRows(name: string): string[] {
  return motifs[name]?.rows ?? made(name);
}

// A run of stitches as one path: each is a little taller than it is wide with
// a sliver of ground beside it, and every second column sits a quarter of a
// stitch lower, which is what makes the surface read as woven.
// A stitch is a dash as thick as it is tall, so a run of them is one stroked
// path at half the length of the same boxes drawn as outlines.
export const stitchHeight = 0.92;
export const stitch = (x: number, y: number) => {
  const middle = y + (x % 2 === 0 ? 0.5 : 0.72);
  return `M${Number((x + 0.08).toFixed(2))} ${Number(middle.toFixed(2))}h.84`;
};

export function motifPath(name: string, mark: '#' | 'o'): string {
  return motifRows(name)
    .flatMap((row, y) => [...row].map((cell, x) => (cell === mark ? stitch(x, y) : '')))
    .join('');
}

export const slug = (name: string) =>
  name
    .toLowerCase()
    .replace(/#/g, '-sharp')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
