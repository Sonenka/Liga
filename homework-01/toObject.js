function toObject(str) {
  const keys = str.split('.');

  function build(i) {
    if (i === keys.length) return {};

    const key = keys[i];
    const value = build(i + 1);

    return { [key]: value };
  }

  return build(0);
}

module.exports = toObject;
