import { readFileSync } from 'fs';
import path from 'path';
const __dirname = path.resolve(path.dirname(''));
const input = readFileSync(__dirname + '/inputs/day07.input', 'utf8');
const relations = input.split('\n');

const locations = new Map();
const needed = {};
const prereq = {};

function parseRelation(r) {
  if (r.includes(' is at ')) {
    const exp = /(\w+) is at (\d+),(\d+)/;
    const info = r.match(exp);
    const key = info[1];
    const coordinates = [info[2], info[3]].map(Number);
    locations.set(key, coordinates);
    processInput(key);
  } else if (r.includes('from')) {
    const exp = /(\w+) is ([+-]\d+),([+-]\d+) from (\w+)/;
    const info = r.match(exp);
    const key = info[1];
    const coordinates = [info[2], info[3]].map(Number);
    const dependent = info[4];
    if (locations.has(dependent)) {
      const [x1, y1] = locations.get(dependent);
      const kc = [coordinates[0] + x1, coordinates[1] + y1];
      locations.set(key, kc);
      processInput(key);
    } else {
      needed[key] = {
        type: 'from',
        loc: dependent,
        coordinates,
      };
      prereq[dependent]
        ? prereq[dependent].add(key)
        : (prereq[dependent] = new Set([key]));
    }
  } else if (r.includes('between')) {
    const exp = /(\w+) is between (\w+) and (\w+)/;
    const info = r.match(exp);
    const key = info[1];
    const d1 = info[2];
    const d2 = info[3];
    if (locations.has(d1) && locations.has(d2)) {
      const [x1, y1] = locations.get(d1);
      const [x2, y2] = locations.get(d2);
      const kc = [(x1 + x2) / 2, (y1 + y2) / 2];
      locations.set(key, kc);
      processInput(key);
    } else {
      needed[key] = {
        type: 'between',
        loc: new Set([d1, d2]),
      };
      if (!locations.has(d1))
        prereq[d1] ? prereq[d1].add(key) : (prereq[d1] = new Set([key]));
      if (!locations.has(d2))
        prereq[d2] ? prereq[d2].add(key) : (prereq[d2] = new Set([key]));
    }
  }
}

function processInput(key) {
  if (!prereq[key]) return;
  for (const v of prereq[key]) {
    if (needed[v].type === 'from') {
      const [dx, dy] = needed[v].coordinates;
      const [x, y] = locations.get(key);
      const [vx, vy] = [x + dx, y + dy];
      locations.set(v, [vx, vy]);
      delete needed[v];
      processInput(v);
    } else if (needed[v].type === 'between') {
      const coordinates = [];
      for (const adj of needed[v].loc) {
        if (!locations.has(adj)) return;
        coordinates.push(locations.get(adj));
      }
      const [[ax, ay], [bx, by]] = coordinates;
      locations.set(v, [(ax + bx) / 2, (ay + by) / 2]);
      processInput(v);
    }
  }
}

function partOne() {
  for (const r of relations) {
    parseRelation(r);
  }
  return locations.get('SHOVEL');
}

console.time('p1');
console.log('the answer to Part One may be', partOne());
console.timeEnd('p1');

function partTwo() {}

console.time('p2');
console.log('the answer to Part Two may be', partTwo());
console.timeEnd('p2');
