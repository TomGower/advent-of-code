import { readFileSync } from 'fs';
import path from 'path';
const __dirname = path.resolve(path.dirname(''));
const input = readFileSync(__dirname + '/inputs/day04.input', 'utf8');
const instructions = input.split('\n');
const colors = ['r', 'o', 'y', 'g', 'b', 'v'];

function partOne() {
  let res = 0;
  for (const i of instructions) {
    res += calculateShortest(i);
  }
  return res;
}

function calculateShortest(instruction) {
  let candidates = [''];
  for (let i = 1; i <= instruction.length; i++) {
    const nextCandidates = [];
    for (const c of colors) {
      for (const v of candidates) {
        nextCandidates.push(v + c);
      }
    }
    for (const c of nextCandidates) {
      let isValid = true;
      for (let j = 0; j < instruction.length; j++) {
        if (instruction[j] === '?') continue;
        if (instruction[j] !== c[j % i]) {
          isValid = false;
          break;
        }
      }
      if (isValid) return i;
    }
    candidates = nextCandidates;
  }
  throw new Error(`this should be impossible, ${instruction}`);
}

console.log('the answer to Part One may be', partOne());

function partTwo() {}

console.log('the answer to Part Two may be', partTwo());
