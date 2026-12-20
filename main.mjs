import { existsSync, readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';

function dedupe(text) {
  const lines = text.split('\n');
  if (lines.length && lines[lines.length - 1] === '') lines.pop();
  if (!lines.length) return '';
  const seen = new Set();
  const out = [lines[0]];
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (!seen.has(line)) {
      seen.add(line);
      out.push(line);
    }
  }
  return out.join('\n') + '\n';
}

if (existsSync('/input')) {
  const files = readdirSync('/input').filter((f) => f.endsWith('.in'));
  if (files.length) {
    mkdirSync('/output', { recursive: true });
    for (const f of files) {
      writeFileSync('/output/' + f.slice(0, -3) + '.out', dedupe(readFileSync('/input/' + f, 'utf8')));
    }
    process.exit(0);
  }
}

let data = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (c) => (data += c));
process.stdin.on('end', () => process.stdout.write(dedupe(data)));
