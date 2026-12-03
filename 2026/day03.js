import { readFileSync } from 'fs';
import path from 'path';
const __dirname = path.resolve(path.dirname(''));
const input = readFileSync(__dirname + '/inputs/day03.input', 'utf8');
const map = input.split('\n');

function partOne() {
  const rows = map.length,
    cols = map[0].length;
  let res = 0;
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      if (map[i][j] === '.') continue;
      for (let k = 1; k + j < cols && k + i < rows; k++) {
        if (
          map[i][j] === '#' &&
          map[i][j + k] === '#' &&
          map[i + k][j] === '#' &&
          map[i + k][j + k] === '#'
        )
          res++;
      }
    }
  }
  return res;
}

console.log('the answer to Part One may be', partOne());

function partTwo() {}

console.log('the answer to Part Two may be', partTwo());
