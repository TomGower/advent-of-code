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

// nope
function partTwo() {
  const rows = map.length,
    cols = map[0].length;
  let res = 0;
  for (let y = 0; y < rows - 1; y++) {
    for (let x = 0; x < cols - 1; x++) {
      if (map[y][x] === '.') continue;
      for (let a = 0; a < rows - y; a++) {
        for (let b = 1; b < cols - x; b++) {
          if (x - a < 0 || y + b >= rows) continue;
          if (x + b - a >= cols || y + a + b >= rows) continue;
          if (
            map[y + a][x + b] === '#' &&
            map[y + b][x - a] === '#' &&
            map[y + a + b][x + b - a] === '#'
          )
            res++;
        }
      }
    }
  }
  return res;
}

console.log('the answer to Part Two may be', partTwo());
