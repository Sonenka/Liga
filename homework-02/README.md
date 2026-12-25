# ДЗ № 2. Запросы к Hacker News API

## 1. Запросы через fetch и XMLHttpRequest

[FetchRequest](./clients/FetchRequest.js) отправляет запросы через `fetch`, а [XHRRequest](./clients/XHRRequest.js) - через `XMLHttpRequest`. У обоих классов есть метод `get(url)`, который возвращает промис с данными.

## 2. Контроллер

[HackerNewsController](./HackerNewsController.js) принимает один из двух клиентов и формирует адреса запросов, выступая в роли фасада. Методы контроллера одинаковы для обоих клиентов.

## Запуск

Откройте [index.html](./index.html) в браузере, нажмите F12 и перейдите во вкладку Console. Для каждого запроса из [index.js](./index.js) сначала выводится результат Fetch, затем XHR.
