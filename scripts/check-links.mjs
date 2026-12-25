import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const script = html.split('<script>')[1].split('</script>')[0];
const pages = runInNewContext(script.slice(0,script.lastIndexOf('      render();')) + `
  D.map((_,i) => chapter(i)).concat(Array.from({length:10}, (_,i) => view(String(i))))
`, {
  document: {body:{classList:{contains:()=>true}}, addEventListener(){}}, addEventListener(){},
  localStorage: {getItem:()=>null}, location:{hash:''}, URLSearchParams
}, {timeout:5000});
const urls = new Set();
for (const page of [...pages, html.split('<script>')[0]]) {
  for (const [,href] of page.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)) {
    if (/^(tel:|mailto:)/.test(href)) continue;
    if (href.startsWith('#')) {
      if (!/^#(?:\d|c\d+)(?:-p\d+)?(?:\?.*)?$/.test(href) ||
          (href.startsWith('#c') && parseInt(href.slice(2)) >= pages.length - 10))
        throw Error('Liên kết nội bộ không hợp lệ: ' + href);
      continue;
    }
    const url = new URL(href);
    if (url.protocol !== 'https:') throw Error(href);
    url.hash = '';
    urls.add(url.href);
  }
}
if (!urls.size) throw Error('Không tìm thấy liên kết ngoài.');
console.log('Số URL cần kiểm tra:',urls.size);
const queue = [...urls];
async function worker() {
  while (queue.length) {
    const url = queue.shift();
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const response = await fetch(url, {signal:AbortSignal.timeout(15000)});
        await response.body?.cancel();
        if (!response.ok) throw Error('HTTP ' + response.status);
        break;
      } catch (e) {
        if (!attempt) await new Promise(resolve=>setTimeout(resolve,1000));
        else {
          console.error(url,e.cause?.message || e.message);
          process.exitCode = 1;
        }
      }
    }
  }
}
await Promise.all(Array.from({length:4}, worker));
