import { readFileSync } from 'fs';
import path from 'path';
const __dirname = path.resolve(path.dirname(''));
const values = readFileSync(__dirname + '/inputs/day02.input', 'utf8');

const order = 'roygbv';
const n = order.length;
const dist = {};
for (let i = 0; i < n; i++) {
  dist[order[i]] = {};
  for (let j = 1; j <= n; j++) {
    const next = order[(i + j) % n];
    dist[order[i]][next] = j;
  }
}

function partOne() {
  let prev = 'r';
  let res = 0;
  for (const v of values) {
    res += dist[prev][v];
    prev = v;
  }
  return res;
}

console.log('the answer to Part One may be', partOne());

function partTwo() {
  const instructions = {};
  for (const v of values) {
    instructions[v] ? instructions[v]++ : (instructions[v] = 1);
  }
  let res = 0;
  let prev = 'r';
  for (let i = 6; i >= 1; i--) {
    if (instructions[order[i % n]]) {
      res += dist[prev][order[i % n]];
      prev = order[i % n];
      instructions[order[i % n]]--;
      res += instructions[order[i % n]] * n;
    }
  }
  return res;
}

console.log('the answer to Part Two may be', partTwo());
