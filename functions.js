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

function caesarCypher(string, key) {
  const alphabet = 'abcdefghijklmnopqrstuvwxyz';

  const alphabetKeys = alphabet.split('');
  const keys = alphabetKeys.map(value => [value]);

  for (let i = 0; i < keys.length; i++) {
    let cipherIndex = i + key;

    if (cipherIndex >= keys.length) {
      cipherIndex = cipherIndex % keys.length;
    }

    const [cipher] = keys[cipherIndex];

    keys[i].push(cipher);
  }

  const stringArray = string.split('');

  const result = [];

  for (let j = 0; j < string.length; j++) {
    const letter = stringArray[j];

    const letterIndexInAlphabet = alphabetKeys.indexOf(letter.toLowerCase());

    if (letterIndexInAlphabet === -1) {
      result.push(letter);
      continue;
    }

    let [, cipher] = keys[letterIndexInAlphabet];

    if (letter.toLowerCase() !== letter) {
      cipher = cipher.toUpperCase();
    }
    result.push(cipher);
  }

  return result.join('');
}

console.log(caesarCypher('abc', 3));

export { capitalize, reverse, calculator, caesarCypher };
