import { readFileSync } from 'fs';
import path from 'path';
const __dirname = path.resolve(path.dirname(''));
const input = readFileSync(__dirname + '/inputs/day06.input', 'utf8');
const lightPairs = input.split('\n');

function partOne() {
  const connections = Array.from({ length: 2500 }).map((_) => []);
  const indegree = new Array(2500).fill(0);
  const visited = new Array(2500).fill(false);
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

function partTwo() {
  const connections = Array.from({ length: 2500 }).map((_) => []);
  const indegree = new Array(2500).fill(0);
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

  const corners = [906, 1063, 1207, 1667];
  const distances = Array.from({ length: 2500 }).map((_) => []);
  for (const c of corners) {
    let queue = [c];
    let steps = 1;
    const currentIndegree = [...indegree];
    const visited = new Array(2500).fill(false);
    visited[c] = true;
    distances[c].push(0);
    while (queue.length > 0) {
      const nextQueue = [];
      for (let i = 0; i < queue.length; i++) {
        for (const v of connections[queue[i]]) {
          if (visited[v]) continue;
          currentIndegree[v]--;
          if (currentIndegree[v] <= 2) {
            distances[v].push(steps);
            nextQueue.push(v);
            visited[v] = true;
          }
        }
      }
      queue = nextQueue;
      steps++;
    }
  }
  // The light with ID 1 goes at coordinates 47,30.
  // The light with ID 2 goes at coordinates 29,59.
  // The light with ID 3 goes at coordinates 56,35.

  console.log(distances[corners[0]]);
  console.log(distances[1]);
  console.log(distances[2]);
  console.log(distances[3]);
  console.log(distances[2026]);
  // calculate distances for points with corner A at Upper left and corner B at Lower Left (identified corners)
  // using positions and distances, calculate possible locations for ID 1, ID 2, ID 3, and ID 2026
  // given known coordinates for 1, 2, and 3, calculate coordinates for 2026
}

console.time('p2');
console.log('the answer to Part Two may be', partTwo());
console.timeEnd('p2');
