/* HTML pagination remains usable when the optional search index is unavailable. */
const controls = document.querySelector('#insight-controls');
const grid = document.querySelector('#article-grid');
const search = document.querySelector('#article-search');
const topic = document.querySelector('#article-topic');
const sort = document.querySelector('#article-sort');
const count = document.querySelector('#article-count');
const empty = document.querySelector('#article-empty');
const pagination = document.querySelector('.blog-pagination');
const original = [...grid.children];
const originalPages = pagination ? [...pagination.children] : [];
const initialCount = count.textContent;
let records, request, revision = 0;
let activeMatches = null;
function node(tag, text, className) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (className) el.className = className;
  return el;
}
function renderCard(record) {
  const card = node('article', '', 'insight-card');
  const imageLink = node('a', '', 'article-image');
  imageLink.href = record.url;
  const image = node('img');
  Object.assign(image, { src: record.thumbnail, alt: record.image_alt, loading: 'lazy', decoding: 'async', width: 1200, height: 675 });
  imageLink.append(image);
  const meta = node('div', '', 'article-meta');
  meta.append(node('span', record.category), node('span', record.reading_time));
  const heading = node('h3');
  const link = node('a', record.title);
  link.href = record.url;
  heading.append(link);
  const editorialDate = record.editorial_reference_date || record.date;
  const date = node('time', new Date(editorialDate).toLocaleDateString('en-GB', { timeZone: 'Asia/Kolkata', day: '2-digit', month: 'long', year: 'numeric' }));
  date.dateTime = editorialDate;
  const read = node('a', 'Read article', 'text-link home-text-link');
  read.href = record.url;
  card.append(imageLink, meta, heading, node('p', record.description), date, read);
  return card;
}
function renderResults(matches, page = 1) {
  activeMatches = matches;
  const pages = Math.ceil(matches.length / 12);
  grid.replaceChildren(...matches.slice((page - 1) * 12, page * 12).map(renderCard));
  count.textContent = `${matches.length} of ${records.length} articles${pages ? ` · Page ${page} of ${pages}` : ''}`;
  empty.hidden = matches.length !== 0;
  if (pagination) {
    pagination.hidden = pages < 2;
    const links = [];
    for (let number = 1; number <= pages; number++) {
      const link = node('a', String(number));
      link.href = number === 1 ? '/blog/' : `/blog/page/${number}/`;
      link.dataset.resultPage = number;
      if (number === page) link.setAttribute('aria-current', 'page');
      links.push(link);
    }
    pagination.replaceChildren(...links);
  }
}
pagination?.addEventListener('click', event => {
  const link = event.target.closest('a[data-result-page]');
  if (!link || !activeMatches) return;
  event.preventDefault();
  renderResults(activeMatches, Number(link.dataset.resultPage));
});
async function updateArticles() {
  const current = ++revision;
  const query = search.value.trim().toLocaleLowerCase();
  if (!query && !topic.value && sort.value === 'newest') {
    grid.replaceChildren(...original);
    count.textContent = initialCount;
    empty.hidden = true;
    activeMatches = null;
    if (pagination) { pagination.hidden = false; pagination.replaceChildren(...originalPages); }
    return;
  }
  count.textContent = 'Searching articles…';
  try {
    request ||= fetch('/assets/blog-index.json').then(response => {
      if (!response.ok) throw new Error('Article index unavailable');
      return response.json();
    });
    records ||= await request;
    if (current !== revision) return;
    const matches = records.filter(a => (!topic.value || a.category === topic.value) &&
      `${a.title} ${a.description} ${a.category}`.toLocaleLowerCase().includes(query));
    matches.sort((a, b) => sort.value === 'title' ? a.title.localeCompare(b.title) :
      (sort.value === 'oldest' ? 1 : -1) * (a.editorial_reference_date || a.date).localeCompare(b.editorial_reference_date || b.date));
    renderResults(matches);
  } catch {
    if (current !== revision) return;
    request = undefined;
    count.textContent = 'Search is temporarily unavailable. Browse the article pages below.';
    if (pagination) pagination.hidden = false;
  }
}
controls.hidden = false;
controls.addEventListener('submit', event => event.preventDefault());
controls.addEventListener('input', updateArticles);
controls.addEventListener('change', updateArticles);
document.querySelector('#reset-articles').addEventListener('click', () => { controls.reset(); updateArticles(); });
