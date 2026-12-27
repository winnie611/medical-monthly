import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const template = fs.readFileSync(path.join(root, 'src', 'template.html'), 'utf8');
const data = fs.readFileSync(path.join(root, 'src', 'data.js'), 'utf8');

if (!template.includes('/*__REPORT_DATA__*/')) {
  throw new Error('template is missing /*__REPORT_DATA__*/ placeholder');
}

const out = template.replace('/*__REPORT_DATA__*/', () => data.trimEnd());
fs.writeFileSync(path.join(root, 'index.html'), out);
console.log('built index.html', out.length, 'chars');
