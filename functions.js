function capitalize(string) {
  const firstLetter = string.slice(0, 1);
  const otherLetters = string.slice(1);

  return `${firstLetter.toUpperCase()}${otherLetters}`;
}

function reverse(string) {
  const reversedStringArray = string.split('').reverse();

  return reversedStringArray.join('');
}

export { capitalize, reverse };
