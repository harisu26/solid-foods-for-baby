const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

// Mobile menu
const menu = $('.menu'), nav = $('#nav');
const setMenu = (open) => {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  menu.textContent = open ? 'Close' : 'Menu';
};
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
});

// Enquiry form: hands the message to WhatsApp or the visitor's email app. Nothing is stored.
const form = $('#enquiry');
if (form) form.addEventListener('submit', (e) => {
  e.preventDefault();
  const v = Object.fromEntries(new FormData(form));
  const text = [`Hi Proteam, I'm ${v.name.trim()}.`, `Type of space: ${v.type}`,
    v.place.trim() ? `Location: ${v.place.trim()}` : null, '', v.msg.trim()].filter((x) => x !== null).join('\n');
  if (e.submitter && e.submitter.value === 'mail') {
    location.href = 'mailto:proteamventure@gmail.com?subject=' +
      encodeURIComponent('Project enquiry: ' + v.type) + '&body=' + encodeURIComponent(text);
  } else {
    window.open('https://wa.me/60123752846?text=' + encodeURIComponent(text), '_blank', 'noopener');
  }
});

// Project filter
const filters = $$('.filters button');
filters.forEach((b) => b.addEventListener('click', () => {
  filters.forEach((x) => x.setAttribute('aria-pressed', x === b));
  $$('article[data-c]').forEach((a) => { a.hidden = !!b.dataset.f && a.dataset.c !== b.dataset.f; });
  const list = $('.projects');
  if (list.getBoundingClientRect().top < 0) list.scrollIntoView();
}));

// Photo viewer, stepping through the photos of one project
const viewer = $('#viewer');
if (viewer) {
  let set = [], at = 0;
  const show = (i) => {
    at = (i + set.length) % set.length;
    const im = viewer.querySelector('img');
    im.src = set[at].src; im.alt = set[at].alt;
    viewer.querySelector('p').textContent = set[at].alt;
  };
  $$('.shot').forEach((b) => b.addEventListener('click', () => {
    set = [...b.closest('article').querySelectorAll('.shot img')];
    show(set.indexOf(b.firstElementChild));
    viewer.showModal();
  }));
  viewer.addEventListener('click', (e) => {
    const d = e.target.dataset.d;
    if (e.target === viewer || d === '0') viewer.close();
    else if (d) show(at + Number(d));
  });
  viewer.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') show(at + 1);
    if (e.key === 'ArrowLeft') show(at - 1);
  });
}
