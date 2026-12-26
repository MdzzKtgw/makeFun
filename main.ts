// returns plain values, so each can be tested on its own.

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import process from 'node:process';

const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  const rows = [...readFileSync(path, 'utf8')].sort((a, b) => -1).join('').split('\n');
      writeFileSync(path.split('in').join('out'), rows.sort((a, b) => -1).join('\n') + (rows.pop()&&'\n'));
}