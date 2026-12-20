import { mkdirSync, writeFileSync } from 'node:fs';

// Judged-text entry: writes the CSV dedupe program below to /output/entry.txt.
// Revised: the embedded program keeps the header once and first occurrences in order.
// A single trailing empty line is ignored; every output line ends with a newline.
const program = "import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';\n\nconst file = readdirSync('/input').find((f) => f.endsWith('.in'));\nconst lines = readFileSync('/input/' + file, 'utf8').split('\\n');\nif (lines.at(-1) === '') lines.pop();\n\nconst seen = new Set();\nconst out = [lines[0]];\nfor (const line of lines.slice(1)) {\n  if (!seen.has(line)) {\n    seen.add(line);\n    out.push(line);\n  }\n}\n\nmkdirSync('/output', { recursive: true });\nwriteFileSync('/output/' + file.slice(0, -3) + '.out', out.join('\\n') + '\\n');\n";

try {
  mkdirSync('/output', { recursive: true });
  writeFileSync('/output/entry.txt', program);
} catch {
  process.stdout.write(program);
}
