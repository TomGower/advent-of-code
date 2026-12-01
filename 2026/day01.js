import {
  MaxPriorityQueue,
  MinPriorityQueue,
} from '@datastructures-js/priority-queue';
import { readFileSync } from 'fs';
import path from 'path';
const __dirname = path.resolve(path.dirname(''));
const values = readFileSync(__dirname + '/inputs/day01.input', 'utf8').split(
  '\n',
);

function partOne() {
  const ids = values.map(Number);
  const counts = new Map();
  for (const v of ids) {
    counts.set(v, (counts.get(v) ?? 0) + 1);
  }
  const pq = new MaxPriorityQueue((a) => a[1]);
  for (const [id, count] of counts) {
    pq.enqueue([id, count]);
  }
  let res = 1;
  for (let i = 0; i < 3; i++) {
    res *= pq.dequeue()[0];
  }
  return res;
}

console.log('the answer to Part One may be', partOne());

function partTwo() {
  const ids = values.map(Number);
  const counts = new Map();
  for (const v of ids) {
    counts.set(v, (counts.get(v) ?? 0) + 1);
  }
  const pq = new MinPriorityQueue((a) => a[1]);
  for (const [id, count] of counts) {
    pq.enqueue([id, count]);
  }
  let res = 1;
  for (let i = 0; i < 3; i++) {
    res *= pq.dequeue()[0];
  }
  return res;
}

console.log('the answer to Part Two may be', partTwo());
