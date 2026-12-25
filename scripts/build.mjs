import {readFileSync, writeFileSync} from 'node:fs';
import {Script} from 'node:vm';

const read = name => readFileSync(new URL('../src/' + name, import.meta.url), 'utf8');
const indent = (source, n) => source.trimEnd().replace(/^./gm, c => ' '.repeat(n) + c);
const scripts = ['content.js', 'progress.js', 'sync.js', 'app.js'].map(read).join('\n');
new Script(scripts);
if (/<\/script\b/i.test(scripts)) throw Error('Thẻ đóng script trong mã nguồn');
const html = read('template.html')
  .replace('/* STYLES */', () => indent(read('styles.css'), 4))
  .replace('/* SCRIPTS */', () => indent(scripts, 6));
writeFileSync(new URL('../index.html', import.meta.url), html);
