const roles = window.roles || [];
const roleGrid = document.querySelector('#role-grid');
const searchInput = document.querySelector('#role-search');
const resultCount = document.querySelector('#result-count');
const emptyState = document.querySelector('#empty-state');
const categoryButtons = document.querySelectorAll('.category-chip');
const modal = document.querySelector('#role-modal');
const modalClose = document.querySelector('#modal-close');
let activeCategory = 'All';

function filterRoles() {
  const query = (searchInput.value || '').trim().toLowerCase();
  let visible = 0;
  document.querySelectorAll('.role-card').forEach((card) => {
    const matchesCategory = activeCategory === 'All' || card.dataset.category === activeCategory;
    const matchesSearch = !query || card.dataset.search.includes(query);
    const show = matchesCategory && matchesSearch;
    card.hidden = !show;
    if (show) visible += 1;
  });
  resultCount.textContent = `${visible} ${visible === 1 ? 'role' : 'roles'}`;
  emptyState.hidden = visible !== 0;
}

categoryButtons.forEach((button) => button.addEventListener('click', () => {
  categoryButtons.forEach((item) => item.classList.remove('active'));
  button.classList.add('active');
  activeCategory = button.dataset.category;
  filterRoles();
}));
searchInput.addEventListener('input', filterRoles);
document.addEventListener('keydown', (event) => {
  if (event.key === '/' && document.activeElement !== searchInput) {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === 'Escape') closeModal();
});
document.querySelector('#open-search').addEventListener('click', () => searchInput.focus());

document.querySelectorAll('.save-button').forEach((button) => button.addEventListener('click', () => {
  button.classList.toggle('saved');
  button.textContent = button.classList.contains('saved') ? '♥' : '♡';
}));

function setText(id, value) { document.querySelector(id).textContent = value; }
function openModal(index) {
  const role = roles[index];
  if (!role) return;
  setText('#modal-icon', role.icon); setText('#modal-category', role.category); setText('#modal-title', role.title);
  setText('#modal-level', `◷ ${role.level}`); setText('#modal-salary', `◈ ${role.salary}`); setText('#modal-overview', role.description);
  document.querySelector('#modal-responsibilities').innerHTML = role.responsibilities.map((item) => `<li>${item}</li>`).join('');
  document.querySelector('#modal-skills').innerHTML = role.skills.map((item) => `<span>${item}</span>`).join('');
  setText('#modal-qualifications', role.qualifications); setText('#modal-entry', role.entry); setText('#modal-progression', role.progression); setText('#modal-related', role.related.join(' · '));
  modal.hidden = false; document.body.style.overflow = 'hidden'; document.querySelector('#save-role').focus();
}
function closeModal() { modal.hidden = true; document.body.style.overflow = ''; }
document.querySelectorAll('.view-role').forEach((button) => button.addEventListener('click', () => openModal(Number(button.dataset.roleIndex))));
modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (event) => { if (event.target === modal) closeModal(); });
document.querySelector('#save-role').addEventListener('click', (event) => {
  const button = event.currentTarget;
  button.classList.toggle('saved');
  button.querySelector('span').textContent = button.classList.contains('saved') ? 'Saved' : 'Save Role';
  button.firstChild.textContent = button.classList.contains('saved') ? '♥ ' : '♡ ';
});
document.querySelector('#menu-button').addEventListener('click', () => document.querySelector('.main-nav').classList.toggle('open'));
