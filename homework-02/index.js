const apiWithFetch = new HackerNewsController(new FetchRequest());
const apiWithXhr = new HackerNewsController(new XHRRequest());

async function logRequest(label, request) {
  try {
    const data = await request;
    console.log(label, data);
    return data;
  } catch (error) {
    console.error(label, error);
  }
}

async function compare(title, request) {
  console.group(title);
  const fetchData = await logRequest('Fetch', request(apiWithFetch));
  const xhrData = await logRequest('XHR', request(apiWithXhr));
  console.groupEnd();
  return [fetchData, xhrData];
}

async function runExamples() {
  const [fetchIds, xhrIds] = await compare('Популярные публикации', api => api.getTopStories());
  const id = fetchIds?.[0] ?? xhrIds?.[0];

  if (!id) {
    console.warn('Нет ID первой публикации. Запросы публикации и автора пропущены.');
    return;
  }

  const [fetchItem, xhrItem] = await compare(`Публикация ${id}`, api => api.getItem(id));
  const author = fetchItem?.by || xhrItem?.by;

  if (!author) {
    console.warn('Имя автора недоступно. Запросы профиля пропущены.');
    return;
  }

  await compare(`Автор публикации - ${author}`, api => api.getUser(author));
}

runExamples();
