import {readFileSync, writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {Script} from 'node:vm';

const read = name => readFileSync(new URL('../src/' + name, import.meta.url), 'utf8');
const indent = (source, n) => source.trimEnd().replace(/^./gm, c => ' '.repeat(n) + c);
const scripts = ['content.js', 'progress.js', 'sync.js', 'app.js'].map(read).join('\n');
new Script(scripts);
if (/<\/script\b/i.test(scripts)) throw Error('Thẻ đóng script trong mã nguồn');
const inline = indent(scripts, 6);
const hash = createHash('sha256').update('\n' + inline + '\n    ').digest('base64');
const html = read('template.html')
  .replace('/* STYLES */', () => indent(read('styles.css'), 4))
  .replace('APP_HASH', hash)
  .replace('/* SCRIPTS */', () => inline);
writeFileSync(new URL('../index.html', import.meta.url), html);
