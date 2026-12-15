// Không có JavaScript thì menu và cả hai cách xem chương trình vẫn hiện đầy đủ.
document.documentElement.classList.add('js');
const button = document.getElementById('menu'), nav = document.getElementById('nav');
button.addEventListener('click', () => button.setAttribute('aria-expanded', nav.classList.toggle('open')));

const toggles = [...document.querySelectorAll('.more')];
const closeAll = except => toggles.forEach(b => {
  if (b === except) return;
  b.parentElement.classList.remove('open');
  b.setAttribute('aria-expanded', 'false');
});
toggles.forEach(b => b.addEventListener('click', () => {
  closeAll(b);
  b.setAttribute('aria-expanded', b.parentElement.classList.toggle('open'));
}));
document.addEventListener('click', e => { if (!nav.contains(e.target)) closeAll(); });
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const open = toggles.find(b => b.getAttribute('aria-expanded') === 'true');
  closeAll();
  if (open) open.focus();
});
nav.addEventListener('click', e => {
  if (!e.target.closest('.sub a')) return;
  closeAll();
  nav.classList.remove('open');
  button.setAttribute('aria-expanded', 'false');
});

document.querySelectorAll('.views').forEach(views => {
  const tabs = [...views.querySelectorAll('[data-view]')];
  const show = name => {
    tabs.forEach(t => t.setAttribute('aria-pressed', t.dataset.view === name));
    views.querySelectorAll('[data-panel]').forEach(p => { p.hidden = p.dataset.panel !== name; });
  };
  views.querySelector('.switch').hidden = false;
  tabs.forEach(t => t.addEventListener('click', () => show(t.dataset.view)));
  show('khoi');
});
