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
const beforeUpdate = key + ".before-v1.0.2";
let backupFailed = false;
let storageWarning = "", pending = 0, blocked = false;
function warnStorage(message) {
  storageWarning = message;
  const box = document.querySelector("#storage-warning");
  if (box) {
    box.textContent = message;
    box.hidden = !message;
  }
}

// Chỉ phục hồi từng trường cho bản cục bộ. Không sửa file nhập hoặc dữ liệu GitHub.
function readLocal() {
  const current = localStorage.getItem(key);
  const raw = current ?? localStorage.getItem("ghmastery.v1");
  if (raw === null) return {};
  let clean, invalid = 0;
  try {
    const value = JSON.parse(raw);
    clean = readProgress(current === null ? {version:1,state:value} : value, () => invalid++);
  } catch {
    clean = null;
  }
  if (clean && !invalid) return clean;
  // Không thay bản gốc nếu chưa sao lưu được (ví dụ hết dung lượng).
  try {
    const pointer = key + ".backup.latest";
    const previous = localStorage.getItem(pointer);
    if (!previous?.startsWith(key + ".backup.") || localStorage.getItem(previous) !== raw) {
      let stamp = Date.now();
      while (localStorage.getItem(key + ".backup." + stamp) !== null) stamp++;
      const backupKey = key + ".backup." + stamp;
      localStorage.setItem(backupKey,raw);
      localStorage.setItem(pointer,backupKey);
    }
    backupFailed = false;
  } catch {
    backupFailed = blocked = true;
    warnStorage("Không thể sao lưu bản lỗi. Đã dừng ghi. Hãy xuất tiến độ trong tab này.");
    return clean;
  }
  if (!clean || !Object.keys(clean).length) {
    blocked = true;
    warnStorage("Không đọc được tiến độ. Bản gốc vẫn còn. Đã dừng tự lưu. Hãy nhập bản JSON hợp lệ trong Cài đặt để khôi phục.");
    return null;
  }
  warnStorage("Đã sao lưu bản gốc trong trình duyệt và bỏ qua " + invalid + " trường lỗi.");
  return clean;
}

try {
  s = readLocal() ?? {};
  // Giữ bản JSON đầu tiên trên chính trình duyệt của người học.
  if (!blocked && !localStorage.getItem(beforeUpdate) && Object.keys(s).length)
    localStorage.setItem(beforeUpdate, snapshot(s));
} catch {
  persist = false;
  warnStorage("Không thể đọc hoặc sao lưu tiến độ. Đã dừng tự lưu. Hãy xuất tiến độ trước khi đóng tab.");
}
let baseline = {...s};

function refreshTab() {
  if (!route) return;
  if (["5","6","7","8"].includes(route) || document.activeElement?.id === "pat") chromeUI();
  else render(true);
}

function save(replace = false) {
  if (!persist || (blocked && !replace)) return false;
  const next = {...s};
  const changes = Object.keys(next).filter(k => next[k] !== baseline[k]);
  if (changes.includes("last") || changes.includes("part")) {
    for (const k of ["last","part"]) if (k in next && !changes.includes(k)) changes.push(k);
  }
  if (!replace && !changes.length) return true;
  baseline = next;
  pending++;
  function write() {
    try {
      if (blocked && !replace) return false;
      const latest = readLocal();
      if (blocked && !replace) return false;
      if (backupFailed) return false;
      const merged = replace ? next : {...latest};
      if (!replace) for (const k of changes) merged[k] = next[k];
      localStorage.setItem(key,snapshot(merged));
      if (replace) {
        blocked = false;
        warnStorage("");
      }
      if (pending === 1) {
        const updated = Object.keys({...next,...merged}).some(k => next[k] !== merged[k]);
        s = merged;
        baseline = {...merged};
        if (updated) refreshTab();
      }
      return true;
    } catch {
      persist = false;
      warnStorage("Không lưu được trên trình duyệt. Hãy xuất tiến độ trước khi đóng tab.");
      return false;
    } finally {
      pending--;
    }
  }
  // Khóa phần đọc–gộp–ghi giữa các tab cùng nguồn khi trình duyệt hỗ trợ.
  if (globalThis.navigator?.locks) return navigator.locks.request(key, write).catch(() => {
    pending--;
    persist = false;
    warnStorage("Không thể khóa bộ nhớ. Hãy xuất tiến độ trước khi đóng tab.");
    return false;
  });
  return write();
}

addEventListener("storage", event => {
  if (event.key !== key || pending || !persist) return;
  try {
    const latest = readLocal();
    if (!latest || backupFailed) return;
    if (blocked) {
      warnStorage("Tab khác đã cập nhật bản lưu. Hãy xuất tiến độ trong tab này trước khi tải lại trang.");
      return;
    }
    const changed = Object.keys({...s,...latest}).some(k =>
      k !== "last" && k !== "part" && s[k] !== latest[k]);
    s = latest;
    baseline = {...latest};
    if (changed) refreshTab();
  } catch {
    warnStorage("Không đọc được thay đổi từ tab khác. Hãy xuất tiến độ trước khi đóng tab.");
  }
});
function snapshot(state) {
  return JSON.stringify({version: 2, state: readProgress({version: 2, state})});
}
function previousBackup() {
  if (!persist || !localStorage.getItem(beforeUpdate)) return "";
  return btn("downloadPrevious()", "Tải bản dự phòng v1.0.2");
}
function downloadPrevious() {
  const raw = localStorage.getItem(beforeUpdate);
  try {
    const state = readProgress(JSON.parse(raw));
    download("GitHub-Mastery-before-v1.0.2.json", snapshot(state), "application/json");
  } catch {
    toast("Không đọc được bản dự phòng.");
  }
}
function backup() {
  download(
    "GitHub-Mastery-progress.json",
    snapshot(s),
    "application/json",
  );
}
function readProgress(data, onInvalid) {
  const state = data?.state;
  if (![1,2].includes(data?.version) || !state || typeof state !== "object" || Array.isArray(state))
    throw Error("Sai định dạng tiến độ.");
  const clean = {};
  for (const [k,v] of Object.entries(state)) {
    if (data.version === 1 && /^q(0|[1-9]\d?)$/.test(k)) {
      const old = legacyQuiz[Number(k.slice(1))];
      if (!old || ![0,1].includes(v)) {
        if (!onInvalid) throw Error("Đáp án cũ không hợp lệ.");
        onInvalid();
        continue;
      }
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
    else if (onInvalid) onInvalid();
    else throw Error("Trường tiến độ không hợp lệ.");
  }
  return clean;
}

function restore(input) {
  if (!input.files[0]) return;
  return input.files[0]
    .text()
    .then(async (t) => {
      const r = readProgress(JSON.parse(t));
      if (confirm("Thay thế tiến độ hiện tại bằng bản đã chọn?")) {
        s = r;
        const stored = await save(true);
        render();
        toast(stored ? "Đã nhập tiến độ" : "Chỉ nhập trong tab, chưa lưu được.");
      }
    })
    .catch(() => toast("File tiến độ không hợp lệ"));
}
