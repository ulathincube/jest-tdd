function capitalize(string) {
  const firstLetter = string.slice(0, 1);
  const otherLetters = string.slice(1);

  return `${firstLetter.toUpperCase()}${otherLetters}`;
}

function reverse(string) {
  const reversedStringArray = string.split('').reverse();

  return reversedStringArray.join('');
}

const calculator = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  multiply: (a, b) => a * b,
  divide: (a, b) => a / b,
};

export { capitalize, reverse, calculator };
