// Оборачивает XMLHttpRequest в Promise для работы с async/await.
class XHRRequest {
  get(url) {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('GET', url);

      xhr.onload = () => {
        if (xhr.status < 200 || xhr.status >= 300) {
          reject(new Error(`HTTP ${xhr.status}`));
          return;
        }

        try {
          resolve(JSON.parse(xhr.responseText));
        } catch (error) {
          reject(error);
        }
      };

      xhr.onerror = () => {
        reject(new Error('Ошибка сети'));
      };

      xhr.send();
    });
  }
}
