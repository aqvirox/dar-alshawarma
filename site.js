'use strict';
const controls = document.querySelector('#categories');
const cards = [...document.querySelectorAll('[data-category]')];
const status = document.querySelector('#menu-status');
function addFilter(id, label) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.dataset.filter = id;
  button.setAttribute('aria-pressed', String(id === 'all'));
  button.setAttribute('aria-controls', 'menu-list');
  controls.append(button);
}
addFilter('all', 'كل الأصناف');
cards.forEach(card => addFilter(card.dataset.category, card.querySelector('h3').textContent));
controls.hidden = false;
controls.addEventListener('click', event => {
  const button = event.target.closest('button[data-filter]');
  if (!button) return;
  const filter = button.dataset.filter;
  controls.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  cards.forEach(card => { card.hidden = filter !== 'all' && card.dataset.category !== filter; });
  status.textContent = filter === 'all' ? 'تظهر كل الأصناف' : 'القسم المعروض: ' + button.textContent;
});
