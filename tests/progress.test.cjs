const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const html = require('node:fs').readFileSync(__dirname + '/../index.html', 'utf8');
const source = html.split('<script>')[1].split('</script>')[0];
const legacy = {q0: 1, q7: 0, last: 7, part: 5, b7: true, d0: true, l00: true, dark: false};

function app(storage = {'ghmastery.v1': JSON.stringify(legacy)}) {
  const context = vm.createContext({
    localStorage: {getItem: k => storage[k] ?? null, setItem: (k,v) => storage[k] = v},
    document: {body:{}, addEventListener(){}, querySelectorAll:()=>[],
      querySelector: s => s === '#pat' ? {value:'github_pat_fake'} : null},
    addEventListener(){}, confirm:()=>true, btoa, atob, AbortSignal,
  });
  const run = code => vm.runInContext(code, context);
  run(source.slice(0, source.lastIndexOf('      render();')) + `
    render = chromeUI = toast = () => {};
    download = (name,data) => globalThis.file = data;
    route = '9';
  `);
  return {context, run, storage};
}

test('all old answers keep their meaning after reordering', () => {
  const {run} = app();
  assert.equal(run('quizzes.size'),23);
  for(let i=0;i<23;i++) {
    const correct = [2,4,6,8,11,13,15,18,20,22].includes(i) ? 1 : 0;
    run('D['+i+'][8].choices.reverse()');
    for(let j=0;j<2;j++) {
      run(`s=readProgress({version:1,state:{q${i}:${j}}})`);
      assert.equal(run(`chapter(${i}).includes('Chính xác. ')`),correct===j);
      assert.equal(run(`chapter(${i}).includes('Thử lại nhé. ')`),correct!==j);
    }
    for(let j=0;j<3;j++) {
      run(`grade(${i},${j}); s=readProgress(JSON.parse(snapshot(s)))`);
      assert.equal(run(`s['q.'+D[${i}][8].id]===D[${i}][8].choices[${j}][0]`),true);
    }
    assert.ok(run(`chapter(${i},true).includes('Đáp án · ')`));
  }
  assert.equal(run('catalogRows(7,"",1,true).split("Tự kiểm tra</b>").length-1'),62);
});

test('storage, export and import preserve v1 and v2 data', async () => {
  const {run,context,storage} = app();
  run('backup()');
  const old = context.file;
  assert.deepEqual(JSON.parse(old),{version:2,state:{'q.offline':'push','q.matrix':'six',
    last:7,part:5,b7:true,d0:true,l00:true,dark:false}});
  run('grade(7,2);backup()');
  const current = context.file;
  assert.equal(app(storage).run('snapshot(s)'),current);
  assert.deepEqual(JSON.parse(storage['ghmastery.v1']),legacy);
  for(const [data,expected] of [[JSON.stringify({version:1,state:legacy}),old],[current,current]]) {
    context.data = data;
    await run('restore({files:[{text:async()=>data}]})');
    assert.equal(run('snapshot(s)'),expected);
  }
  for(const [version,state] of [[1,{q0:2}],[2,{'q.matrix':'push'}],[2,{q0:1}],[2,{token:'secret'}],[3,{}]])
    assert.throws(()=>run('readProgress('+JSON.stringify({version,state})+')'));
});

test('GitHub mock migrates v1, writes v2, stops on conflicting SHA and clears invalid tokens',async()=>{
  const {run,context} = app();
  let remote = {version:1,state:legacy}, sha='first', writes=0, expired=false;
  context.fetch = async(url,opts)=>{
    assert.ok(url.startsWith('https://api.github.com/'));
    assert.equal(opts.headers.Authorization,'Bearer github_pat_fake');
    if(expired) return {ok:false,status:401};
    const login='student';
    let data={login};
    if(url.endsWith('/github-mastery-data')) data={name:'github-mastery-data',owner:{login},size:2,private:true,visibility:'private'};
    if(url.endsWith('/progress.json')) {
      if(opts.method==='PUT') {
        const body=JSON.parse(opts.body);
        assert.equal(body.sha,sha);
        remote=JSON.parse(atob(body.content));
        writes++;
        data={content:{sha:sha='next'}};
      } else data={type:'file',sha,encoding:'base64',content:btoa(JSON.stringify(remote)),size:200};
    }
    return {ok:true,status:200,json:async()=>data};
  };
  await run("personal.run('connect')");
  await run("s={};personal.run('pull')");
  assert.equal(run("s['q.matrix']"),'six');
  await run("grade(1,2);personal.run('push')");
  assert.equal(writes,1);
  assert.equal(remote.version,2);
  assert.equal(remote.state['q.base'],run('D[1][8].choices[2][0]'));
  assert.ok(!JSON.stringify(remote).includes('github_pat'));
  await run("s={};personal.run('pull')");
  assert.equal(run('snapshot(s)'),JSON.stringify(remote));
  sha='other';
  await run("grade(0,0);personal.run('push')");
  assert.equal(writes,1);
  assert.match(run('personal.panel()'),/đã thay đổi/);
  expired=true;
  await run("personal.run('pull')");
  assert.match(run('personal.panel()'),/id="pat"/);
});

test('each chapter shows a valid review date on screen and in print', () => {
  const {run} = app();
  for (const date of run('D.map(d => d.reviewed)'))
    assert.equal(new Date(date).toISOString().slice(0,10),date);
  assert.ok(run('D.every((d,i) => [true,false].every(print => chapter(i,print).includes(\'<time datetime="\' + d.reviewed + \'">\')))'));
});

test('recipe pages preserve chapter numbers, filtered links and print all matches', () => {
  const {run} = app();
  const rows = (page, query='', all=false) =>
    run(`catalogRows(5,${JSON.stringify(query)},${page},${all})`);
  const ids = html => [...html.matchAll(/onclick="copyCode\((\d+)\)"/g)].map(m=>Number(m[1]));
  const pages = [1,2,3].map(i=>ids(rows(i)));
  assert.deepEqual(pages.map(p=>p.length),[8,8,7]);
  assert.deepEqual(pages.flat(),Array.from({length:23},(_,i)=>i));
  assert.deepEqual(ids(rows(99)),pages[2]);
  assert.deepEqual(ids(rows(2,'matrix.yml')),[7]);
  assert.match(rows(1,'matrix.yml'), /href="#c7"/);
  assert.deepEqual(ids(rows(1,'actions\/checkout@v7')),[6,7,8,13]);
  assert.deepEqual(ids(rows(2,'',true)),pages.flat());
  assert.match(rows(1,'__no_match__'),/Không tìm thấy/);
});
