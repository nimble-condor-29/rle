import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import process from 'node:process';

const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  writeFileSync(join('/output', name.slice(0, - 2) + 'out'), readFileSync(path, 'utf8').split('\n').slice(1).join('\n').replace(/(.)\1*/g, (line) => line.length + line[0]));
}
