// Picking threads (src/components/Loom.astro says what it does). Everything a
// thread owns on the page is looked up once, so a pick touches that thread's
// own shapes and the two lines that answer it.
const svg = 'http://www.w3.org/2000/svg';
const root = document.documentElement;
const find = (selector) => document.querySelector(selector);
const { bands, threads, words } = JSON.parse(find('[data-record]').textContent);

const cloth = find('[data-cloth]');
const loom = find('[data-loom]');
const own = find('[data-own]');
const pointer = find('[data-pointer]');
const bar = find('[data-picked]');
const list = find('[data-picked-threads]');
const line = find('[data-picked-line]');
const said = find('[data-picked-said]');
const item = find('[data-picked-item]').content.firstElementChild;

const gather = (attribute) => {
  const by = new Map();
  for (const element of document.querySelectorAll(`[${attribute}]`)) {
    const key = element.getAttribute(attribute);
    if (by.has(key)) by.get(key).push(element);
    else by.set(key, [element]);
  }
  return by;
};
const swatches = gather('data-thread');
const cells = gather('data-cell');
const tags = gather('data-tag');
const columns = [...document.querySelectorAll('[data-column]')].map((column) => ({
  slug: column.getAttribute('data-cell'),
  x: column.x.baseVal.value,
  width: column.width.baseVal.value,
}));

// Each picked thread, in the order it was picked, with what was made for it.
const picked = new Map();

function add(slug) {
  const { x } = columns.find((column) => column.slug === slug);
  const mark = document.createElementNS(svg, 'g');
  for (const n of [0, 1]) {
    const motif = document.createElementNS(svg, 'use');
    motif.setAttribute('href', `#motif-${slug}`);
    motif.setAttribute('x', x);
    motif.setAttribute('y', Number(own.dataset.top) + n * Number(own.dataset.step));
    mark.append(motif);
  }
  own.append(mark);

  const entry = item.cloneNode(true);
  entry.querySelector('button').setAttribute('data-thread', slug);
  entry.querySelector('rect').setAttribute('fill', `url(#piece-${slug})`);
  entry.querySelector('bdi').textContent = threads[slug].name;
  list.append(entry);
  picked.set(slug, { mark, entry });
}

function drop(slug) {
  const { mark, entry } = picked.get(slug);
  mark.remove();
  entry.remove();
  picked.delete(slug);
}

function mark(slug) {
  const on = picked.has(slug);
  for (const swatch of swatches.get(slug) ?? []) swatch.setAttribute('aria-pressed', String(on));
  for (const cell of cells.get(slug) ?? []) cell.toggleAttribute('data-on', on);
}

// What the picked threads have in common: every band that holds them all.
function answer() {
  const slugs = [...picked.keys()];
  const shared = slugs.length ? bands.filter((_, n) => slugs.every((slug) => threads[slug].in.includes(n))) : [];
  for (const band of bands) for (const tag of tags.get(band.id) ?? []) tag.toggleAttribute('data-on', shared.includes(band));
  root.toggleAttribute('data-picking', slugs.length > 0);
  bar.hidden = slugs.length === 0;

  if (!shared.length) {
    line.textContent = slugs.length ? words.apart : '';
  } else if (slugs.length === 1 && shared.length === 1 && shared[0].id === 'self-study') {
    line.textContent = words.studied;
  } else {
    line.replaceChildren(`${slugs.length === 1 ? words.runs : words.meet} `);
    shared.forEach((band, index) => {
      const link = document.createElement('a');
      link.href = band.href;
      link.className = 'link';
      const name = document.createElement('bdi');
      name.textContent = band.name;
      link.append(name);
      if (index) line.append(words.separator);
      line.append(link);
    });
  }
  said.textContent = line.textContent;
}

// Focus that was in the bar moves to the next thread there, and once the bar
// has gone, to the thread's own swatch, so a keyboard reader is never dropped
// back at the top of the page.
function toggle(slug) {
  const entry = picked.get(slug)?.entry;
  const held = entry?.contains(document.activeElement);
  const next = held && (entry.nextElementSibling ?? entry.previousElementSibling);
  if (entry) drop(slug);
  else add(slug);
  mark(slug);
  answer();
  if (held) (next ? next.querySelector('button') : swatches.get(slug)?.at(-1))?.focus({ preventScroll: true });
}

function release() {
  if (!picked.size) return;
  const slugs = [...picked.keys()];
  const held = bar.contains(document.activeElement);
  for (const slug of slugs) {
    drop(slug);
    mark(slug);
  }
  answer();
  if (held) swatches.get(slugs.at(-1))?.at(-1)?.focus({ preventScroll: true });
}

document.addEventListener('click', (event) => {
  const button = event.target.closest?.('[data-thread]');
  if (button) toggle(button.getAttribute('data-thread'));
  else if (event.target.closest?.('[data-let-go]')) release();
});

// Escape lets go, unless it is closing something that is open over the page.
document.addEventListener(
  'keydown',
  (event) => {
    if (event.key === 'Escape' && !find('dialog[open], [data-language-menu][open], [data-site-menu][open]')) release();
  },
  true,
);

// The thread nearest a pointer on the cloth.
function under(event, box) {
  const x = ((event.clientX - box.left) / box.width) * cloth.viewBox.baseVal.width;
  const distance = (column) => Math.abs(column.x + column.width / 2 - x);
  return columns.reduce((best, column) => (distance(column) < distance(best) ? column : best)).slug;
}

cloth.addEventListener('click', (event) => toggle(under(event, cloth.getBoundingClientRect())));

let named = null;
cloth.addEventListener('pointermove', (event) => {
  if (event.pointerType === 'touch') return;
  const box = cloth.getBoundingClientRect();
  const slug = under(event, box);
  if (slug !== named) {
    named = slug;
    pointer.firstElementChild.textContent = threads[slug].name;
    pointer.lastElementChild.textContent = threads[slug].reads;
    pointer.hidden = false;
  }
  const x = Math.min(Math.max(event.clientX - box.left, 90), box.width - 90);
  pointer.style.transform = `translate(${x}px, ${event.clientY - box.top + 22}px) translateX(-50%)`;
});
cloth.addEventListener('pointerleave', () => {
  named = null;
  pointer.hidden = true;
});

// A jump and the focus stop clear of the bar, whatever its height. It is set on
// the root itself, not through a custom property: that would inherit, and
// restyle the whole page a second time on every pick.
new ResizeObserver(() => {
  root.style.scrollPaddingBottom = bar.hidden ? '' : `calc(${bar.offsetHeight}px + 1rem)`;
}).observe(bar);

for (const buttons of swatches.values()) for (const button of buttons) button.disabled = false;
for (const element of document.querySelectorAll('[data-needs-script]')) element.hidden = false;
