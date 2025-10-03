import { capitalize, reverse, calculator } from './functions';

test('capitalize', () => {
  expect(capitalize('word')).toBe('Word');
});

test('reverse', () => {
  expect(reverse('word')).toBe('drow');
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
