function sum(total) {
  function add(number) {
    if (number === undefined) {
      return total;
    }

    return sum(total + number);
  }

  add.valueOf = function () {
    return total;
  };

  return add;
}

module.exports = sum;
