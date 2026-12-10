import { readFileSync } from 'fs';
import path from 'path';
const __dirname = path.resolve(path.dirname(''));
const input = readFileSync(__dirname + '/inputs/day05.input', 'utf8');
const buttons = `[*9] [bksp] [oct] [/2] [9] [0->1] [*7] [5] [1->9]`;

const operations = [
  'multiply by 9',
  'delete last',
  'octal',
  'floor divide 2',
  'add 9 to end',
  '0 to 1',
  'multiply by 7',
  'add 5 to end',
  '1 to 9',
];

function partOne() {
  const distinctValues = new Set([0]);
  let values = new Set([0]);
  for (let i = 0; i < 3; i++) {
    const nextValues = new Set();
    for (const v of values) {
      distinctValues.add(v);
      nextValues.add(v * 9);
      let v2 = v.toString();
      if (v2.length === 1) {
        nextValues.add(0);
      } else {
        nextValues.add(+v2.slice(0, -1));
      }
      nextValues.add(+v.toString(8));
      nextValues.add(Math.floor(v / 2));
      nextValues.add(parseInt('' + v + 9));
      let v3 = v.toString().replaceAll('0', '1');
      nextValues.add(+v3);
      nextValues.add(v * 7);
      nextValues.add(parseInt('' + v + 5));
      let v4 = v.toString().replaceAll('1', '9');
      nextValues.add(+v4);
    }
    values = nextValues;
  }
  for (const v of values) {
    distinctValues.add(v);
  }
  return [...distinctValues].reduce((acc, curr) => acc + curr, 0);
}

console.time('p1');
console.log('the answer to Part One may be', partOne());
console.timeEnd('p1');

function partTwo() {
  const distinctValues = new Set();
  let values = new Set([0]);
  while (values.size > 0) {
    const nextValues = new Set();
    for (const v of values) {
      if (distinctValues.has(v)) continue;
      distinctValues.add(v);
      const v1 = v * 9;
      if (v1 < 10000) nextValues.add(v1);
      let v2 = v.toString();
      if (v2.length === 1) {
        nextValues.add(0);
      } else {
        nextValues.add(+v2.slice(0, -1));
      }
      const v3 = parseInt(v.toString(8));
      if (v3 < 10000) nextValues.add(v3);
      nextValues.add(Math.floor(v / 2));
      const v4 = '' + v + 9;
      if (v4.length < 5) nextValues.add(+v4);
      const v5 = v.toString().replaceAll('0', '1');
      nextValues.add(+v5);
      const v6 = v * 7;
      if (v6 < 10000) nextValues.add(v6);
      const v7 = '' + v + 5;
      if (v7.length < 5) nextValues.add(+v7);
      const v8 = v.toString().replaceAll('1', '9');
      nextValues.add(+v8);
    }
    values = nextValues;
  }
  for (const v of values) {
    distinctValues.add(v);
  }
  return [...distinctValues].reduce((acc, curr) => acc + curr, 0);
}

console.time('p2');
console.log('the answer to Part Two may be', partTwo());
console.timeEnd('p2');
