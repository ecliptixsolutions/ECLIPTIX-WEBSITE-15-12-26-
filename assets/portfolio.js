const filterForm = document.querySelector('#portfolio-filters');
const cards = [...document.querySelectorAll('.portfolio-card')];
const count = document.querySelector('#project-count');
const empty = document.querySelector('#portfolio-empty');
const category = document.querySelector('#project-category');
const industry = document.querySelector('#project-industry');
const status = document.querySelector('#project-status');
function filterProjects() {
  let visible = 0;
  for (const card of cards) {
    const matches = (!category.value || card.dataset.categories.split('|').includes(category.value)) &&
      (!industry.value || card.dataset.industry === industry.value) &&
      (!status.value || card.dataset.status === status.value);
    card.hidden = !matches;
    if (matches) visible++;
  }
  count.textContent = `${visible} of ${cards.length} projects`;
  empty.hidden = visible > 0;
}
filterForm.hidden = false;
filterProjects();
filterForm.addEventListener('change', filterProjects);
document.querySelector('#reset-projects').addEventListener('click', () => {
  filterForm.reset();
  filterProjects();
});

const preview = document.querySelector('#project-preview');
const previewImage = preview.querySelector('img');
const previewTitle = preview.querySelector('h2');
let previewTrigger;
document.querySelectorAll('.preview-link').forEach(link => {
  link.addEventListener('click', event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    previewTrigger = link;
    previewImage.src = link.href;
    previewImage.alt = link.querySelector('img').alt;
    previewTitle.textContent = link.dataset.title;
    preview.showModal();
    document.body.classList.add('preview-open');
  });
});
preview.querySelector('button').addEventListener('click', () => preview.close());
preview.addEventListener('click', event => {
  if (event.target === preview) {
    const box = preview.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) preview.close();
  }
});
preview.addEventListener('close', () => {
  document.body.classList.remove('preview-open');
  previewTrigger?.focus();
});

// Direct project links remain usable even after a visitor has narrowed the gallery.
function revealProject() {
  const project = document.getElementById(location.hash.slice(1));
  if (project?.classList.contains('portfolio-card') && project.hidden) {
    filterForm.reset();
    filterProjects();
    project.scrollIntoView();
  }
}
window.addEventListener('hashchange', revealProject);
revealProject();
