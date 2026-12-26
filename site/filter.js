// Filters the links that are already in the page, and keeps the filter in the
// address so that a search can be shared.
const form = document.querySelector('form');
const items = [...document.querySelectorAll('[data-text]')];
const sections = [...document.querySelectorAll('main section')];
const count = document.querySelector('#count');
const empty = document.querySelector('#empty');
const reset = document.querySelector('button[type=reset]');
const plain = (s) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
const index = items.map((el) => plain(el.dataset.text));

const inTime = (el, want) => {
  const min = Number(el.dataset.min);
  if (want === 'long') return !el.dataset.min && !el.dataset.template;
  if (!el.dataset.min) return false;
  return want === '5' ? min <= 5 : want === '15' ? min <= 15 : min > 15;
};

function apply() {
  const f = Object.fromEntries(new FormData(form));
  const words = plain(f.q).split(/\s+/).filter(Boolean);
  let shown = 0;
  items.forEach((el, i) => {
    const d = el.dataset;
    const ok = words.every((w) => index[i].includes(w))
      && (!f.topic || d.topic === f.topic)
      && (!f.size || d.size === f.size || d.size === 'Any')
      && (!f.time || inTime(el, f.time))
      && (!f.free || 'free' in d)
      && (!f.start || 'start' in d);
    el.hidden = !ok;
    shown += ok;
  });
  for (const s of sections) {
    s.hidden = !s.querySelector('[data-text]:not([hidden])');
    const link = document.querySelector(`nav a[href="#${s.id}"]`);
    if (link) link.parentElement.hidden = s.hidden;
  }
  empty.hidden = shown > 0;
  const active = Object.values(f).some(Boolean);
  reset.hidden = !active;
  count.textContent = active ? `${shown} of ${items.length} shown` : `${items.length} links and templates`;

  const query = new URLSearchParams(Object.entries(f).filter(([, v]) => v)).toString();
  history.replaceState(null, '', (query ? `?${query}` : location.pathname) + location.hash);
}

for (const [k, v] of new URLSearchParams(location.search)) {
  const field = form.elements[k];
  if (!field) continue;
  if (field.type === 'checkbox') field.checked = v === '1';
  else field.value = v;
  // An unknown option leaves a select empty, so go back to "all".
  if (field.tagName === 'SELECT' && field.selectedIndex < 0) field.selectedIndex = 0;
}
form.addEventListener('input', apply);
form.addEventListener('submit', (e) => { e.preventDefault(); apply(); });
form.addEventListener('reset', () => setTimeout(() => { apply(); form.elements.q.focus(); }));
document.documentElement.classList.remove('nojs');
apply();
