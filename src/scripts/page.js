// What every page's script does once the page has parsed: the theme control,
// the menus, the glide to a section and the mark on the one being read, the
// certificate dialog, and the private form on a document page. The one part
// that has to run before the first paint, the stored theme, is inline in
// src/layouts/Base.astro. All of it is an addition: without it the menus
// still open, a section link still jumps, a certificate and a document's
// download are still links to their PDFs.
const root = document.documentElement;

function current() {
  return (
    root.getAttribute('data-theme') ||
    (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  );
}

// Closes an open menu, the language menu or the phone menu, when the
// event landed outside it or was Escape, and puts focus back on its
// summary in the second case.
function dismiss(event) {
  var menus = document.querySelectorAll('[data-language-menu][open], [data-site-menu][open]');
  Array.prototype.forEach.call(menus, function (menu) {
    if (event.type === 'keydown') {
      if (event.key !== 'Escape') return;
      menu.removeAttribute('open');
      var summary = menu.querySelector('summary');
      if (summary) summary.focus();
    } else if (!menu.contains(event.target)) {
      menu.removeAttribute('open');
    }
  });
}

// The parts of the home page that waited, laid out one to an idle moment once
// the page has loaded, so no single step holds the page up. A jump needs every
// height to be real, so `whole` lays out what is left before one is measured.
function whole() {
  root.removeAttribute('data-parts-wait');
}
function rest() {
  if (!root.hasAttribute('data-parts-wait')) return;
  var parts = Array.prototype.slice.call(document.querySelectorAll('.part'));
  var idle = window.requestIdleCallback || function (run) { return setTimeout(run, 50); };
  function next() {
    var part = parts.shift();
    if (!part || !root.hasAttribute('data-parts-wait')) return whole();
    part.setAttribute('data-laid', '');
    idle(next);
  }
  idle(next);
}

// The home page's sections and the header's links to them. The link
// for the section being read carries `aria-current="location"`, in
// the header's row and in the phone menu alike: the last section
// whose heading has reached the line a jump leaves a heading on, the
// first before any has, and the last at the foot of the page. It is
// read from the headings' positions once per frame while the page
// scrolls, so it is a function of where the page is and nothing else.
//
// A plain press on a section link whose section is on this page
// glides there instead of jumping: 350ms on the entrance curve, to
// where the jump would have left the heading, the scroll padding
// below the header. Under reduced motion it goes there in one step.
// Either way the address then takes the anchor, through pushState so
// the browser does not jump again, and focus moves to the heading, so
// the next Tab starts from the section. A modified press, and a press
// on a document page, whose sections are on another page, are left to
// the browser. The phone menu closes on the press.
//
// Without this the links are the anchors they already are: the jump
// lands in the same place, and only the glide and the mark are lost.
function sections() {
  var headings = document.querySelectorAll('[data-section]');
  var links = document.querySelectorAll('[data-section-link]');
  var header = document.querySelector('body > header');
  var glide = null;

  document.addEventListener('click', function (event) {
    var link = event.target.closest ? event.target.closest('[data-section-link]') : null;
    if (!link) return;
    var menu = link.closest('[data-site-menu]');
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (menu) menu.removeAttribute('open');
    if (!headings.length || link.pathname !== location.pathname) return;
    var heading = document.getElementById(link.getAttribute('data-section-link'));
    if (!heading) return;
    event.preventDefault();
    go(heading);
  });

  if (!headings.length) return;

  // The line a jump leaves a heading on: the scroll padding, which is
  // the header's height and a step more.
  function line() {
    return parseFloat(getComputedStyle(root).scrollPaddingTop) || header.getBoundingClientRect().bottom;
  }

  // Where the page stands with a heading on the line. Measured through
  // the heading's section rather than the heading itself, which may be
  // mid-reveal and moved by it.
  function stop(heading) {
    var box = (heading.closest('section') || heading).getBoundingClientRect();
    var end = document.documentElement.scrollHeight - window.innerHeight;
    return Math.max(0, Math.min(end, window.scrollY + box.top - line()));
  }

  function arrive(heading) {
    glide = null;
    history.pushState(null, '', '#' + heading.id);
    heading.setAttribute('tabindex', '-1');
    heading.focus({ preventScroll: true });
    mark();
  }

  function go(heading) {
    whole();
    var from = window.scrollY;
    var to = stop(heading);
    if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || from === to) {
      window.scrollTo(0, to);
      arrive(heading);
      return;
    }
    var start = null;
    var token = {};
    glide = token;
    function step(now) {
      if (glide !== token) return;
      if (start === null) start = now;
      var progress = Math.min((now - start) / 350, 1);
      window.scrollTo(0, from + (to - from) * enter(progress));
      if (progress < 1) requestAnimationFrame(step);
      else arrive(heading);
    }
    requestAnimationFrame(step);
  }

  function mark() {
    var reach = line() + 8;
    var current = headings[0];
    var foot = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    Array.prototype.forEach.call(headings, function (heading) {
      if ((heading.closest('section') || heading).getBoundingClientRect().top <= reach) current = heading;
    });
    if (foot) current = headings[headings.length - 1];
    Array.prototype.forEach.call(links, function (link) {
      if (link.getAttribute('data-section-link') === current.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  // A reader who scrolls during a glide takes the page back from it.
  ['wheel', 'touchstart', 'keydown'].forEach(function (type) {
    window.addEventListener(
      type,
      function () {
        glide = null;
      },
      { passive: true },
    );
  });

  var queued = false;
  window.addEventListener(
    'scroll',
    function () {
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () {
        queued = false;
        mark();
      });
    },
    { passive: true },
  );
  mark();
}

// The header's name on the home page, where the first screen's
// heading already says it: hidden while that heading shows below the
// header, shown once it has gone under it. Read from the two boxes
// once per frame while the page scrolls or resizes, as the current
// section is, and first in a frame rather than at DOMContentLoaded,
// which can run before the stylesheet has laid the header out; a
// frame waits for it. `data-name-follows` on the root is what lets the
// stylesheet hide the name. The head sets it before the first paint
// when the page opens at its first screen, since a slow page paints
// long before it has parsed; this sets it after the first reading
// otherwise, so a page opened at a section below shows the name from
// the start, and takes it off where there is nothing to follow. The
// fade comes on a frame after the first reading, through
// `data-name-moving`, so nothing fades at load. With no script, under
// reduced motion, and on the documents, the name shows.
function follow() {
  var name = document.querySelector('[data-home-name]');
  var heading = document.querySelector('h1#about');
  var header = document.querySelector('body > header');
  var motion = matchMedia('(prefers-reduced-motion: no-preference)').matches;
  if (!name || !heading || !header || !motion) {
    root.removeAttribute('data-name-follows');
    return;
  }

  function read() {
    if (heading.getBoundingClientRect().bottom <= header.getBoundingClientRect().bottom) name.setAttribute('data-name-shown', '');
    else name.removeAttribute('data-name-shown');
  }

  var queued = false;
  function queue() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () {
      queued = false;
      read();
    });
  }

  requestAnimationFrame(function () {
    read();
    root.setAttribute('data-name-follows', '');
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    requestAnimationFrame(function () {
      root.setAttribute('data-name-moving', '');
    });
  });
}

// Turns a click on a certificate card into the page's dialog: the
// preview, the caption, and the address the card carries. Without
// this the card is the link to its PDF it already is, which is why a
// modified click (a new tab, a download) is left alone, and why a
// browser whose dialog cannot open modally is left alone too: the
// link is cancelled only where the dialog will open. Escape and the
// focus trap are the dialog's own; the close returns focus to the
// card that opened it.
function certificates() {
  var dialog = document.querySelector('[data-certificate-dialog]');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  var image = dialog.querySelector('[data-certificate-image]');
  var caption = dialog.querySelector('[data-certificate-caption]');
  var link = dialog.querySelector('[data-certificate-link]');
  var opener = null;

  document.addEventListener('click', function (event) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    var card = event.target.closest ? event.target.closest('[data-document]') : null;
    if (!card) return;
    event.preventDefault();
    // The size first, so the dialog opens at the box the image will
    // fill rather than growing when it arrives.
    image.setAttribute('width', card.getAttribute('data-preview-width'));
    image.setAttribute('height', card.getAttribute('data-preview-height'));
    image.setAttribute('src', card.getAttribute('data-preview'));
    image.setAttribute('alt', card.getAttribute('data-caption'));
    caption.textContent = card.getAttribute('data-caption');
    link.setAttribute('href', card.getAttribute('data-document'));
    opener = card;
    dialog.showModal();
  });

  // The close control, and the backdrop, which is a click whose target
  // is the dialog itself rather than anything inside it.
  dialog.addEventListener('click', function (event) {
    var close = event.target.closest ? event.target.closest('[data-certificate-close]') : null;
    if (close || event.target === dialog) dialog.close();
  });

  dialog.addEventListener('close', function () {
    if (opener) opener.focus();
    opener = null;
  });
}

// Turns the download control on a document page into the form that
// fills the document's contact line, then prints it, and only where
// the page was opened at the marked address. The values go into the
// two hidden slots the contact line already has, the page prints under
// the name the published document already has, and the slots and the
// title are both put back; docs/development.md says why the document is
// made here rather than published, and at which address. Nothing is
// stored and nothing is sent.
//
// Everywhere else the control is the link to the published PDF it
// already is: at an unmarked address, with no script at all, and in a
// browser whose dialog cannot open modally. The link is cancelled only
// where the dialog is about to open.
function documents() {
  var dialog = document.querySelector('[data-document-dialog]');
  var contact = document.querySelector('[data-cv-contact]');
  if (!dialog || !contact || typeof dialog.showModal !== 'function') return;
  var form = dialog.querySelector('[data-document-form]');
  var opener = null;
  // Set between the generate and the close it causes, so the close
  // handler prints instead of clearing. Printing is deferred to the
  // close event rather than called beside it, because a modal dialog
  // would otherwise be part of what prints, and because the order of
  // a queued close event against a synchronous print is not something
  // to depend on.
  var generating = false;

  function slot(which) {
    return contact.querySelector('[data-contact-slot="' + which + '"]');
  }

  // Chrome names a printed PDF after the page's title and appends
  // `.pdf`, so the title is what decides the name a generated document
  // lands under, and for the length of the print it is the published
  // document's: `/saud-alnasser/resume.en.pdf` gives `resume.en`, and
  // the extension comes back on the way out. Read off the control's own
  // address rather than written down here, so the file a reader
  // generates and the one the site publishes cannot disagree.
  function named(control) {
    return control.getAttribute('href').split('/').pop().replace(/\.[^.]+$/, '');
  }

  // The page's own title, and putting it back. It goes everywhere the
  // clear below goes and once more besides, the moment print() returns,
  // because a title left behind renames the tab, the history entry, and
  // anything bookmarked from it, and `afterprint` is no more reliable
  // here than it is for the contact line.
  //
  // It writes only where the title has actually moved, because a reader
  // who opens the form and changes their mind has to see it stand
  // completely still, and assigning a title its own value still replaces
  // the text anything watching the document is watching.
  var title = document.title;
  function restore() {
    if (document.title !== title) document.title = title;
  }

  // Back to the state a published document is in: both slots empty and
  // hidden. Idempotent, because both the close path and afterprint
  // call it.
  function clear() {
    ['email', 'phone'].forEach(function (which) {
      var item = slot(which);
      if (!item) return;
      item.querySelector('span').textContent = '';
      item.hidden = true;
    });
    if (form) form.reset();
  }

  // Whether this page was opened at the address the form belongs to.
  // The token is written here and in scripts/form-marker.mjs, which is
  // what the render step and the tests navigate with; this script
  // cannot import that module, so the two are held together by every
  // test that opens the form failing where they disagree. Compared
  // lowercased, so a fragment typed as #ME still works.
  //
  // It latches, and only ever turns on. The skip link is the first
  // focusable element in the body and points at #content, so the one
  // reader this form is for replaces the fragment before reaching the
  // control. A gate that re-read the address at the click would be off
  // by then, and silently: the icon would simply download.
  function mine() {
    return location.hash.toLowerCase() === '#me';
  }
  var marked = mine();
  window.addEventListener('hashchange', function () {
    if (mine()) marked = true;
  });

  document.addEventListener('click', function (event) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    var control = event.target.closest ? event.target.closest('[data-document-download]') : null;
    if (!control) return;
    // Unmarked, the control does what its href says and downloads the
    // published PDF, which is what every reader of the site gets. The
    // guard sits after the lookup rather than at the top of the
    // handler, and nowhere near the early return above, because the
    // handlers have to be bound for the latch to be able to fire later.
    if (!marked) return;
    event.preventDefault();
    // The third of three clears, and the one that needs no event to
    // fire: a dismissed dialog clears on close and a printed document
    // clears on afterprint, but a browser that fires neither would
    // otherwise hand the next reader of this tab the last one's
    // details, on the document and in the fields, and leave the tab
    // still calling itself by the last document's file name.
    clear();
    restore();
    opener = control;
    dialog.showModal();
  });

  if (form) {
    form.addEventListener('submit', function (event) {
      // Nothing is submitted anywhere: the form has no action, its
      // method is `dialog`, and this cancels even that.
      event.preventDefault();
      ['email', 'phone'].forEach(function (which) {
        var item = slot(which);
        var value = form.querySelector('[data-document-field="' + which + '"]').value.trim();
        if (!item) return;
        item.querySelector('span').textContent = value;
        item.hidden = value === '';
      });
      generating = true;
      dialog.close();
    });
  }

  dialog.addEventListener('click', function (event) {
    var close = event.target.closest ? event.target.closest('[data-document-close]') : null;
    if (close || event.target === dialog) dialog.close();
  });

  dialog.addEventListener('close', function () {
    var control = opener;
    opener = null;
    if (control) control.focus();
    if (generating) {
      generating = false;
      document.title = named(control);
      // `finally`, because a print() that throws would otherwise skip
      // the restore and leave the tab, its history entry, and anything
      // bookmarked from it calling themselves resume.en for the life
      // of the page. `afterprint` does not fire in that case either,
      // so this is the only restore standing.
      //
      // The restore only, and not the clear beside it, which is the
      // one asymmetry here that is deliberate. The contact line has to
      // survive this call: the document is still being printed when
      // print() returns, so emptying the slots here would take the
      // reader's details off the very page being rendered. That is why
      // clearing is `afterprint`'s and the dialog's, and why a
      // throwing print() leaves the line filled in the reader's own
      // tab until the next click. Their data, their machine, nothing
      // published. Tried on 2026-09-11: pairing them here fails 40
      // cases that assert the line is filled after the print.
      try {
        window.print();
      } finally {
        restore();
      }
      return;
    }
    clear();
    restore();
  });

  // The other half of both. `afterprint` is not uniformly reliable,
  // which is why the close path clears and restores as well.
  window.addEventListener('afterprint', function () {
    clear();
    restore();
  });
}

// The entrance curve, --ease-enter in the stylesheet,
// cubic-bezier(0.05, 0.7, 0.1, 1): how far along a glide is at a given fraction of the time, found by halving for the
// curve's parameter at that time.
function enter(time) {
  function at(t, a, b) {
    return 3 * (1 - t) * (1 - t) * t * a + 3 * (1 - t) * t * t * b + t * t * t;
  }
  var low = 0;
  var high = 1;
  for (var i = 0; i < 24; i += 1) {
    var middle = (low + high) / 2;
    if (at(middle, 0.05, 0.1) < time) low = middle;
    else high = middle;
  }
  return at((low + high) / 2, 0.7, 1);
}

window.addEventListener('load', rest);
// Any other link to a place on this page, before the browser follows it.
document.addEventListener('click', function (event) {
  if (event.target.closest && event.target.closest('a[href^="#"]')) whole();
}, true);

document.addEventListener('DOMContentLoaded', function () {
  document.addEventListener('click', dismiss);
  document.addEventListener('keydown', dismiss);
  // First, since the head hid the name and only this shows it again.
  follow();
  sections();
  certificates();
  documents();

  var control = document.querySelector('[data-theme-toggle]');
  if (!control) return;
  control.addEventListener('click', function () {
    var next = current() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch (error) {}
  });
});
