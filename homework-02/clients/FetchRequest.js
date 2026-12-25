// Отправляет GET-запрос через fetch и возвращает данные из JSON.
class FetchRequest {
  async get(url) {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return response.json();
  }
}
