const controls = document.querySelector('#insight-controls');
const grid = document.querySelector('#article-grid');
const articles = [...grid.querySelectorAll('article')];
const search = document.querySelector('#article-search');
const topic = document.querySelector('#article-topic');
const sort = document.querySelector('#article-sort');
const count = document.querySelector('#article-count');
const empty = document.querySelector('#article-empty');
function updateArticles() {
  const query = search.value.trim().toLocaleLowerCase();
  let visible = 0;
  const ordered = [...articles].sort((a, b) => sort.value === 'title'
    ? a.dataset.title.localeCompare(b.dataset.title)
    : (sort.value === 'oldest' ? 1 : -1) * a.dataset.date.localeCompare(b.dataset.date));
  for (const article of ordered) {
    article.hidden = !!((topic.value && article.dataset.topic !== topic.value) || !article.textContent.toLocaleLowerCase().includes(query));
    if (!article.hidden) visible++;
    grid.append(article);
  }
  count.textContent = `${visible} of ${articles.length} articles`;
  empty.hidden = visible !== 0;
}
controls.hidden = false;
controls.addEventListener('input', updateArticles);
controls.addEventListener('change', updateArticles);
document.querySelector('#reset-articles').addEventListener('click', () => {
  controls.reset();
  updateArticles();
});
updateArticles();
