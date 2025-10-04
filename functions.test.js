import {
  capitalize,
  reverse,
  calculator,
  caesarCypher,
  analyzeArray,
} from './functions';

describe('capitalize', () => {
  it('capitalize', () => {
    expect(capitalize('word')).toBe('Word');
  });
});

describe('reverse', () => {
  it('reverse', () => {
    expect(reverse('word')).toBe('drow');
  });
});

describe('calculator', () => {
  it('calculator is defined', () => {
    expect(calculator).toBeDefined();
  });

  it('add', () => {
    expect(calculator.add(1, 3)).toBe(4);
  });

  it('subtract', () => {
    expect(calculator.subtract(4, 2)).toBe(2);
  });

  it('multiply', () => {
    expect(calculator.multiply(3, 5)).toBe(15);
  });

  it('divide', () => {
    expect(calculator.divide(6, 3)).toBe(2);
  });
});

describe('caesar cypher', () => {
  it('encrypts text', () => {
    expect(caesarCypher('xyz', 3)).toBe('abc');
  });

  it('maintains uppercase state', () => {
    expect(caesarCypher('HeLLo', 3)).toBe('KhOOr');
  });

  it('respects special characters', () => {
    expect(caesarCypher('Hello, World!', 3)).toBe('Khoor, Zruog!');
  });
});

describe('analyze array', () => {
  it('returns object with values', () => {
    expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
      average: 4,
      min: 1,
      max: 8,
      length: 6,
    });
  });
});
