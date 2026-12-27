import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
const MAKEFUN_INPUT_DIR = process.env.MAKEFUN_INPUT_DIR || '/input';
const MAKEFUN_OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(MAKEFUN_INPUT_DIR)[0];
writeFileSync(join(MAKEFUN_OUTPUT_DIR, name.slice(0, -2) + 'out'), readFileSync(join(MAKEFUN_INPUT_DIR, name), 'utf8').split('\n').map((line) => line.replace(/(.)(.)/gsu, '$2$1')).join('\n'));
