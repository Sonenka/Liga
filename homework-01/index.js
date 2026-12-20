const sum = require('./sum');
const toObject = require('./toObject');

// 1. Суммирование цепочкой вызовов
const result = sum(2)(3)(5);
console.log(result());   // 10
console.log(result * 2); // 20
console.log(result - 5); // 5

// 2. Преобразование строки во вложенный объект
const path = 'one.two.three.four.five';
console.dir(toObject(path), { depth: null });
