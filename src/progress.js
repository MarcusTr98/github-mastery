const key = "ghmastery.v2";
// Vị trí trong bản cũ cố định, độc lập với thứ tự hiển thị hiện tại.
const legacyQuiz = [
  ["offline", "commit", "push"],
  ["base", "main", "fix"],
  ["undo", "erase", "revert"],
  ["shared", "package", "template"],
  ["release", "commit", "milestone"],
  ["vote", "discussions", "secret"],
  ["checks", "always", "rule"],
  ["matrix", "six", "two"],
  ["binary", "cache", "artifact"],
  ["manual", "dispatch", "call"],
  ["tag", "asset", "all"],
  ["source", "private", "release"],
  ["semver", "numeric", "text"],
  ["pages", "repo", "site"],
  ["jobs", "needs", "runner"],
  ["image", "latest", "digest"],
  ["downloads", "unknown", "three"],
  ["signature", "raw", "json"],
  ["leak", "delete", "revoke"],
  ["ipad", "codespaces", "editor"],
  ["evidence", "claim", "test"],
  ["minutes", "eight", "five"],
  ["conflict", "overwrite", "compare"]
];
const quizzes = new Map(D.map(d => ["q." + d[8].id, d[8].choices]));
let s = {},
  persist = true,
  timer,
  route,
  idx,
  step = 0,
  fail = false;
try {
  const current = localStorage.getItem(key);
  s = readProgress(current === null
    ? {version: 1, state: JSON.parse(localStorage.getItem("ghmastery.v1") ?? "{}")}
    : JSON.parse(current));
} catch {
  persist = false;
}
function save() {
  try {
    localStorage.setItem(key, snapshot(s));
  } catch {
    persist = false;
    toast("Không lưu được trên trình duyệt. Hãy xuất tiến độ.");
  }
}
function snapshot(state) {
  return JSON.stringify({version: 2, state: readProgress({version: 2, state})});
}
function backup() {
  download(
    "GitHub-Mastery-progress.json",
    snapshot(s),
    "application/json",
  );
}
function readProgress(data) {
  const state = data?.state;
  if (![1,2].includes(data?.version) || !state || typeof state !== "object" || Array.isArray(state))
    throw Error("Sai định dạng tiến độ.");
  const clean = {};
  for (const [k,v] of Object.entries(state)) {
    if (data.version === 1 && /^q(0|[1-9]\d?)$/.test(k)) {
      const old = legacyQuiz[Number(k.slice(1))];
      if (!old || ![0,1].includes(v)) throw Error("Đáp án cũ không hợp lệ.");
      clean["q." + old[0]] = old[v + 1];
      continue;
    }
    if (data.version === 2 && quizzes.get(k)?.some(([id]) => id === v)) {
      clean[k] = v;
      continue;
    }
    const chapter = /^[bd](0|[1-9]\d?)$/.test(k) && D[+k.slice(1)];
    if ((k === "dark" && typeof v === "boolean") ||
        (chapter && typeof v === "boolean") ||
        (/^l\d\d$/.test(k) && L[+k[1]]?.[+k[2]+2] && typeof v === "boolean") ||
        (k === "last" && Number.isInteger(v) && D[v]) ||
        (k === "part" && Number.isInteger(v) && v >= 0 && v < 100))
      clean[k] = v;
    else throw Error("Trường tiến độ không hợp lệ.");
  }
  return clean;
}

function restore(input) {
  if (!input.files[0]) return;
  return input.files[0]
    .text()
    .then((t) => {
      const r = readProgress(JSON.parse(t));
      if (confirm("Thay thế tiến độ hiện tại bằng bản đã chọn?")) {
        s = r;
        save();
        render();
        toast("Đã nhập tiến độ");
      }
    })
    .catch(() => toast("File tiến độ không hợp lệ"));
}
