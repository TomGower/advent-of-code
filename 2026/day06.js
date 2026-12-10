import { readFileSync } from 'fs';
import path from 'path';
const __dirname = path.resolve(path.dirname(''));
const input = readFileSync(__dirname + '/inputs/day06.input', 'utf8');
const lightPairs = input.split('\n');

function partOne() {
  const connections = Array.from({ length: 5000 }).map((_) => []);
  const indegree = new Array(2000).fill(0);
  const visited = new Array(2000).fill(false);
  for (const row of lightPairs) {
    const [a, connected] = row.split('-');
    const base = +a;
    const lights = connected.trim().split(',').map(Number);
    for (const l of lights) {
      indegree[base]++;
      indegree[l]++;
      connections[base].push(l);
      connections[l].push(base);
    }
  }
  const queue = [];
  for (let i = 0; i < indegree.length; i++) {
    if (connections[i].length === 2) {
      queue.push(i);
      visited[i] = true;
    }
  }
  for (let i = 0; i < queue.length; i++) {
    for (const v of connections[queue[i]]) {
      if (visited[v]) continue;
      indegree[v]--;
      if (indegree[v] <= 2) {
        queue.push(v);
        visited[v] = true;
      }
    }
  }
  return queue.at(-1);
}

console.time('p1');
console.log('the answer to Part One may be', partOne());
console.timeEnd('p1');

function partTwo() {}

console.time('p2');
console.log('the answer to Part Two may be', partTwo());
console.timeEnd('p2');
