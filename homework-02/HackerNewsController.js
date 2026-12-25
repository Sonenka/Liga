// Фасад формирует адреса Hacker News и передаёт запросы выбранному клиенту.
class HackerNewsController {
  constructor(client) {
    this.baseUrl = 'https://hacker-news.firebaseio.com/v0';
    this.client = client;
  }

  get(path) {
    return this.client.get(this.baseUrl + path);
  }

  getTopStories() {
    return this.get('/topstories.json');
  }

  getUser(name) {
    return this.get(`/user/${name}.json`);
  }

  getItem(id) {
    return this.get(`/item/${id}.json`);
  }
}
