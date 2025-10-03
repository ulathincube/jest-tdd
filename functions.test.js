import { capitalize, reverse } from './functions';

test('capitalize', () => {
  expect(capitalize('word')).toBe('Word');
});

test('reverse', () => {
  expect(reverse('word')).toBe('drow');
});
