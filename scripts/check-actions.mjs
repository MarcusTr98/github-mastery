import {readFileSync} from 'node:fs';

const content = readFileSync(new URL('../src/content.js', import.meta.url), 'utf8');
const actions = new Map();
for (const [,name,major] of content.matchAll(/uses:\s*([\w.-]+\/[\w.-]+)@v(\d+)\b/g)) {
  if (!actions.has(name)) actions.set(name, new Set());
  actions.get(name).add(Number(major));
}
if (!actions.size) throw Error('Không tìm thấy Actions trong bài học.');
for (const [name, versions] of actions) {
  try {
    const res = await fetch('https://api.github.com/repos/' + name + '/releases/latest', {
      headers: {Accept:'application/vnd.github+json'},
      signal: AbortSignal.timeout(15000)
    });
    if (!res.ok) throw Error('HTTP ' + res.status);
    const tag = (await res.json()).tag_name;
    const major = /^v?(\d+)\./.exec(tag)?.[1];
    if (!major) throw Error('Tag không hợp lệ: ' + tag);
    for (const version of versions) {
      const ok = version === Number(major);
      console.log(name + '@v' + version, '→', tag, ok ? 'OK' : 'Cần rà soát');
      if (!ok) process.exitCode = 1;
    }
  } catch (e) {
    console.error(name, e.cause?.message || e.message);
    process.exitCode = 1;
  }
}
