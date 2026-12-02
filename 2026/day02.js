import { readFileSync } from 'fs';
import path from 'path';
const __dirname = path.resolve(path.dirname(''));
const values = readFileSync(__dirname + '/inputs/day02.input', 'utf8');

function partOne() {
  const order = 'roygbv';
  const dist = {};
  for (let i = 0; i < order.length; i++) {
    dist[order[i]] = {};
    for (let j = 1; j <= order.length; j++) {
      const next = order[(i + j) % order.length];
      dist[order[i]][next] = j;
    }
  }
  let res = dist.r[values[0]];
  for (let i = 1; i < values.length; i++) {
    res += dist[values[i - 1]][values[i]];
  }
  return res;
}

console.log('the answer to Part One may be', partOne());
