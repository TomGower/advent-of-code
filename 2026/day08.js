import { readFileSync } from 'fs';
import path from 'path';
const __dirname = path.resolve(path.dirname(''));
const input = readFileSync(__dirname + '/inputs/day08.input', 'utf8');
const lines = input.split('\n');
const seed = lines[0].split(':')[1].trim();
const passwordStart = +lines[1].split(':')[1];
const passwordLength = +lines[2].split(':')[1];

function partOne() {
  let s = seed;
  let step = 1;
  while (s.length < passwordLength + passwordStart) {
    const sub = s
      .slice(step - 1, step - 1 + step)
      .split('')
      .reverse()
      .join('');
    s = s + sub;
    step++;
  }
  return s.slice(passwordStart - 1, passwordStart - 1 + passwordLength);
}

console.time('p1');
console.log('the answer to Part One may be', partOne());
console.timeEnd('p1');

function partTwo() {}

console.time('p2');
console.log('the answer to Part Two may be', partTwo());
console.timeEnd('p2');
