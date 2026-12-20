import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const file = readdirSync('/input').find((f) => f.endsWith('.in'));
const lines = readFileSync('/input/' + file, 'utf8').split('\n');
if (lines.at(-1) === '') lines.pop();

const seen = new Set();
const out = [lines[0]];
for (const line of lines.slice(1)) {
  if (!seen.has(line)) {
    seen.add(line);
    out.push(line);
  }
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/' + file.slice(0, -3) + '.out', out.join('\n') + '\n');
