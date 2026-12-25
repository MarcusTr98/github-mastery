const $ = (s) => document.querySelector(s),
  B = document.body,
  esc = (v) =>
    String(v)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;"),
  n = (i) => String(+i + 1).padStart(2, "0");
const paths = [
  "M6 3v12a4 4 0 1 0 4 4 M6 14q12 0 12-7 M18 7a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5 M6 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6",
  "M3 10 12 3l9 7v11h-6v-7H9v7H3Z",
  "M12 6Q6 3 2 5v15q5-2 10 1 5-3 10-1V5q-4-2-10 1v15",
  "M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2ZM9 3v16m6 2V5",
  "M4 3h16v19l-8-6-8 6Z",
  "M9 3h6m-5 0v7l-7 10q0 1 2 1h14q2 0 2-1l-7-10V3M7 15h10",
  "M3 5h18v14H3ZM7 9l3 3-3 3m6 0h4",
  "M3 3h7v6H3ZM14 3h7v6h-7ZM8 16h8v6H8ZM6 9v3h12V9m-6 3v4",
  "M9 18h6v-2a7 7 0 1 0-6 0v2m1 3h4",
  "M4 4h16v16H4ZM8 8h8M8 12h8M8 16h4",
  "M3 8h18M3 16h18M7 5v6m10 2v6",
  "M21 21l-5-5M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16",
  "M21 14A10 10 0 0 1 10 3a9 9 0 1 0 11 11Z",
  "M6 8V3h12v5M6 17H2V8h20v9h-4M6 14h12v8H6Z",
  "M3 6h18M3 12h18M3 18h18",
  "M5 12l4 4L20 5",
  "M8 8h12v13H8ZM4 16H3V3h12v2",
  "M6 3l15 9-15 9Z",
  "M12 3v12m-5-5 5 5 5-5M3 15v6h18v-6",
  "M7 18h10a4 4 0 1 0 0-8 6 6 0 0 0-12 1 4 4 0 0 0 2 7Z",
  "M4 4h16v12H4ZM8 21h8m-4-5v5",
  "M12 2l9 5v10l-9 5-9-5V7ZM3 7l9 5 9-5m-9 5v10",
  "M12 3v2m0 14v2M3 12h2m14 0h2M6 6l1 1m10 10 1 1M6 18l1-1M17 7l1-1M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8",
];
function I(i) {
  return (
    '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    paths[i] +
    '"/></svg>'
  );
}
const pages = [
    "Tổng quan",
    "Lộ trình học",
    "Bản đồ kiến thức",
    "Đã lưu",
    "Phòng thực hành",
    "Kho công thức",
    "Kiến trúc & mô phỏng",
    "Kho ý tưởng",
    "Từ điển",
    "Cài đặt & bản in",
  ];
function toast(x) {
  $("#toast").textContent = x;
  clearTimeout(window.note);
  window.note = setTimeout(() => ($("#toast").textContent = ""), 2700);
}
const count = () => D.filter((d, i) => s["d" + i]).length,
  link = (r, title, c = "btn") =>
    '<a class="' + c + '" href="#' + r + '">' + title + "</a>",
  btn = (f, t, c = "btn") =>
    '<button class="' + c + '" onclick="' + f + '">' + t + "</button>",
  menu = () => {
    if (B.classList.toggle("open")) $("nav .active")?.focus();
  };
function chromeUI() {
  B.classList.toggle("dark", !!s.dark);
  $("aside").innerHTML =
    link(0, I(0) + "GitHub Mastery", "brand") +
    "<nav>" +
    pages
      .map(
        (x, i) =>
          (i === 0
            ? '<div class="cap">Học tập</div>'
            : i === 4
              ? '<div class="cap">Thư viện</div>'
              : i === 9
                ? '<div class="cap">Tùy chọn</div>'
                : "") +
          link(
            i,
            I(i + 1) +
              x +
              (i == 3
                ? " · " + D.filter((d, j) => s["b" + j]).length
                : ""),
            i == route || (i == 1 && idx >= 0) ? "active" : "",
          ),
      )
      .join("") +
    '</nav><div class="foot"><div class="row spread"><b>Tiến độ học</b>' +
    Math.round((count() / D.length) * 100) +
    '%</div><progress max="' +
    D.length +
    '" value="' +
    count() +
    '"></progress><small>' +
    count() +
    " / " +
    D.length +
    " chương hoàn thành</small></div>";
  $("header").innerHTML =
    '<button aria-label="Mở mục lục" class="mobile" onclick="menu()">' +
    I(14) +
    '</button><b class="mobile">GitHub Mastery</b><span class="crumb">Cẩm nang　/</span><span class="desktop">' +
    (pages[route] || "Chương " + n(idx)) +
    "</span>" +
    (idx >= 0
      ? '<button class="resume btn" title="Sao chép liên kết đến đoạn đang đọc" onclick="copyPosition()">Sao chép link</button>'
      : "") +
    '<button class="search btn"  aria-label="Tìm kiếm" onclick="searchBox()">' +
    I(11) +
    '<span>Tìm kiếm...</span><kbd>⌘ K</kbd></button><button title="Đổi sáng tối" aria-label="Đổi sáng tối" onclick="s.dark=!s.dark;save();chromeUI()">' +
    I(s.dark ? 22 : 12) +
    '</button><button title="In trang này" aria-label="In trang này" onclick="printing(false)">' +
    I(13) +
    "</button>";
}
function item(i) {
  return link(
    "c" + i,
    '<span class="num ' +
      (s["d" + i] ? "done" : "") +
      '">' +
      (s["d" + i] ? I(15) : n(i)) +
      '</span><span class="txt">' +
      D[i][0] +
      "<small>" +
      D[i][1] +
      "</small></span>" +
      (s["b" + i] ? I(4) : "") +
      '<span class="muted">›</span>',
    "item",
  );
}
const list = (a = 0, b = D.length) =>
    '<div class="box">' +
    D.slice(a, b)
      .map((d, i) => item(i + Number(a)))
      .join("") +
    "</div>",
  title = (x, y) => "<h1>" + x + '</h1><p class="lead">' + y + "</p>";
const art =
  '<div class="art"><svg viewBox="0 0 320 240" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3"><path d="M40 120H282"/><path d="M84 120C120 120 94 52 139 52H194C232 52 218 120 256 120" stroke="var(--green)"/><path d="M84 120C115 120 93 186 135 186H203" stroke-dasharray="5 5"/></g>' +
  [
    [48, 120],
    [84, 120],
    [140, 52, 1],
    [193, 52, 1],
    [153, 120],
    [256, 120, 1],
    [144, 186],
    [200, 186],
  ]
    .map(
      ([x, y, g]) =>
        '<circle cx="' +
        x +
        '" cy="' +
        y +
        '" r="8" stroke="' +
        (g ? "var(--green)" : "currentColor") +
        '" stroke-width="3" fill="var(--bg)"/>',
    )
    .join("") +
  '<g fill="var(--green)"><rect x="231" y="95" width="50" height="50" rx="14"/><path d="M245 120l7 7 15-16" stroke="var(--bg)" stroke-width="4" fill="none" stroke-linecap="round"/></g><g font-family="monospace" font-size="13" fill="currentColor"><text x="128" y="32">fix/csv</text><text x="139" y="101">main</text><text x="224" y="191">test</text><text x="233" y="166">v1.2.1</text></g></svg></div>';
function home() {
  let next = s.last || 0;
  if (s["d" + next])
    next = Math.max(
      0,
      D.findIndex((_, i) => !s["d" + i]),
    );
  return (
    '<section class="hero box"><span class="pill">' +
    I(2) +
    " Cẩm nang thực hành</span><h1>GitHub Mastery</h1><p>Từ lần commit đầu tiên đến khi khách nhận bản cập nhật. Học qua 23 chương và 9 bài thực hành với HoaDon và GitHub Mastery.</p>" +
    link(
      "c" + next + (s.last === next && s.part ? "-p" + s.part : ""),
      I(2) +
        (count() === D.length
          ? "Ôn lại từ đầu"
          : s.last != null
            ? "Tiếp tục · " + n(next)
            : "Bắt đầu học"),
      "primary",
    ) +
    " " +
    link(2, "Xem bản đồ") +
    art +
    '</section><div class="grid">' +
    [4, 5, 6]
      .map((p, i) =>
        link(
          p,
          I(p + 1) +
            "<div>" +
            pages[p] +
            "<small>" +
            [
              "9 bài có checklist",
              "YAML, Git và Python",
              "Thử chạy CI/CD",
            ][i] +
            "</small></div>",
          "card box",
        ),
      )
      .join("") +
    '</div><div class="row spread" style="margin:30px 0 14px"><h2 style="margin:0">Lộ trình học</h2>' +
    link(1, "Xem 23 chương", "muted") +
    "</div>" +
    list(0, 4) +
    "<h2>Quy trình phát hành</h2>" +
    sim()
  );
}
function code(i) {
  return (
    '<section class="code"><div class="row spread">' +
    F[i] +
    btn("copyCode(" + i + ")", I(16) + " Sao chép", "") +
    '</div><pre tabindex="0">' +
    esc(D[i][4]) +
    "</pre></section>"
  );
}
async function copyCode(i, k = 4) {
  let v = D[i][k];
  try {
    await navigator.clipboard.writeText(v);
    toast("Đã sao chép");
  } catch {
    let el = document.createElement("textarea");
    el.value = v;
    B.append(el);
    el.select();
    let ok = document.execCommand("copy");
    el.remove();
    toast(ok ? "Đã sao chép" : "Hãy chọn và sao chép đoạn mã thủ công");
  }
}
function practice(i) {
  const [note, file, source] = D[i].slice(12);
  return (
    "<h2>Kiểm tra thực tế</h2><p>" +
    esc(note) +
    "</p>" +
    (file
      ? '<section class="code"><div class="row spread">' +
        file +
        btn("copyCode(" + i + ",14)", I(16) + " Sao chép", "") +
        '</div><pre tabindex="0">' +
        esc(source) +
        "</pre></section>"
      : "")
  );
}
function syncLesson() {
  return `<h2>Đọc và ghi progress.json</h2>
    <p>Đặt đường dẫn API là <code>/repos/TEN/github-mastery-data/contents/progress.json</code>. Trước mỗi thao tác, kiểm tra chủ kho và trạng thái private. Chỉ gửi token qua tiêu đề Authorization đến api.github.com.</p>
    <ol>
      <li><b>Đọc.</b> GET trả về nội dung dạng Base64 và SHA của file. Giải mã, kiểm tra version và kiểu dữ liệu trước khi dùng. Base64 không bảo mật dữ liệu.</li>
      <li><b>Tạo.</b> Nếu kho truy cập được và chưa có file, gửi PUT gồm message và content đã mã hóa Base64. Thành công trả về 201. Lỗi 404 cũng có thể do thiếu quyền.</li>
      <li><b>Cập nhật.</b> Gửi PUT kèm SHA của bản đã đọc. Khi nhận 200, giữ SHA mới cho lần lưu sau. Bỏ qua nếu dữ liệu không đổi.</li>
    </ol>
    <h2>Khi hai máy cùng học</h2>
    <p>Hai máy cùng tải bản A. MacBook lưu thành B. Điện thoại vẫn dựa trên A nên phải dừng khi phát hiện SHA khác hoặc API báo 409. Xuất bản trên điện thoại ra JSON trước khi tải B, đối chiếu các mục khác nhau và đánh dấu lại phần còn thiếu. Nếu mất mạng, tiếp tục học cục bộ rồi lưu lại khi có kết nối.</p>
    <h2>Khôi phục một bản cũ</h2>
    <p>Mở progress.json trên GitHub, chọn History, tìm commit cần khôi phục và tải file Raw tại mốc đó. Xuất bản hiện tại để dự phòng, nhập file cũ trong Cài đặt và kiểm tra trước khi lưu lại. Việc nhập thay thế tiến độ trên máy.</p>
    <div class="tools">${link(9,"Mở Cài đặt","primary")}${linkExternal("Hướng dẫn cấp token","docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens")}</div>`;
}
function chapter(i, print = false) {
  let [a, b, c, d, e, f, g, q, quiz, correct, z, u] = D[i];
  const selected = s["q." + quiz.id];
  return (
    '<section class="lesson"><div class="row spread"><span class="pill">Chương ' +
    n(i) +
    " / " + D.length + "</span>" +
    btn(
      "mark('b'," + i + ")",
      I(4) + (s["b" + i] ? "Đã lưu" : "Lưu bài"),
    ) +
    "</div>" +
    title(a, b + " " +
      '<small class="muted">Rà soát ngày <time datetime="' + D[i].reviewed + '">' +
      D[i].reviewed.split("-").reverse().join("/") + '</time></small>') +
    "<p>" +
    c +
    (i === 22 ? "</p><h2>Chuẩn bị kho riêng</h2><p>" : "</p><h2>Thử với HoaDon</h2><p>") +
    d +
    "</p>" +
    practice(i) +
    code(i) +
    "<h2>Đọc kết quả</h2><p>" +
    f +
    "</p>" +
    (i === 22 ? syncLesson() : "") +
    '<div class="warn"><b>Cần lưu ý</b><br>' +
    g +
    '</div><div class="box pad quiz"><h3>Tự kiểm tra</h3>' +
    q +
    quiz.choices
      .map(([id, v], j) =>
        btn(
          "grade(" + i + "," + j + ")",
          v,
          "btn " +
            (selected === id ? (id === correct ? "good" : "bad") : ""),
        ),
      )
      .join("") +
    '<div class="answer">' +
    (print
      ? "Đáp án · " + quiz.choices.find(([id]) => id === correct)[1] + ". " + z
      : selected != null
        ? (selected === correct ? "Chính xác. " : "Thử lại nhé. ") + z
        : "") +
    '</div></div><a class="btn" target="_blank" rel="noopener" href="https://docs.github.com/en/' +
    u +
    '">' +
    I(2) +
    " Tài liệu GitHub · " +
    a +
    '</a><div class="tools spread rule">' +
    link(i ? "c" + (i - 1) : 1, i ? "Bài trước" : "Lộ trình") +
    btn(
      "mark('d'," + i + ")",
      I(15) + (s["d" + i] ? "Đã học · Bỏ đánh dấu" : "Đánh dấu đã học"),
      "primary",
    ) +
    link(
      i === D.length - 1 ? 1 : "c" + (i + 1),
      i === D.length - 1 ? "Lộ trình" : "Bài tiếp",
    ) +
    "</div></section>"
  );
}
function mark(k, i) {
  s[k + i] = !s[k + i];
  save();
  render(true);
  $(k === "b" ? ".lesson .spread button" : ".lesson .rule button")?.focus(
    { preventScroll: true },
  );
}
function grade(i, j) {
  const quiz = D[i][8];
  s["q." + quiz.id] = quiz.choices[j][0];
  save();
  render(true);
  document
    .querySelectorAll(".quiz button")
    [j]?.focus({ preventScroll: true });
}
function sim() {
  return (
    '<div class="box pad noPrint"><div class="row spread"><b>Mô phỏng CI/CD</b><small>Không chạy lệnh thật</small></div><div id="stage"></div><label class="check"><input type="checkbox" onchange="fail=this.checked;move(0)" ' +
    (fail ? "checked" : "") +
    ">Giả lập test CSV thất bại</label></div>"
  );
}
function move(j, run = false) {
  clearTimeout(timer);
  if (!$("#stage")) return;
  step = fail ? Math.min(j, 1) : j;
  let bad = fail && step === 1;
  $("#stage").innerHTML =
    '<div class="flow">' +
    flow
      .map((x, k) =>
        btn(
          "move(" + k + ")",
          I([0, 15, 21, 4, 19, 20][k]) + x,
          "btn " + (k === step ? "now" : k < step ? "done" : " "),
        ),
      )
      .join("<i></i>") +
    '</div><p aria-live="polite"><b>' +
    (bad ? "Đã dừng tại Test" : flow[step]) +
    "</b> · " +
    (bad
      ? "Tên khách sai dấu. Không tạo EXE hay phát hành. Bỏ chọn lỗi và chạy lại."
      : explain[step]) +
    '</p><div class="tools">' +
    btn(
      run ? "move(step)" : "move(0,true)",
      run ? "Tạm dừng" : I(17) + " Chạy từ đầu",
      "primary",
    ) +
    btn("move(Math.max(0,step-1))", "Lùi") +
    btn("move((step+1)%6)", "Bước tiếp") +
    "</div>";
  if (run && step < 5 && !bad)
    timer = setTimeout(() => move(step + 1, step < 4 && !fail), 2100);
}
const dict = {};
D.forEach((d, i) =>
  V[i].split(";").forEach((x) => {
    let [k, v] = x.split("=");
    dict[k] = [v, i];
  }),
);
const norm = (x) =>
  String(x)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll("đ", "d");
const pageSize = 8;
function recipe(i) {
  const d = D[i];
  return (
    "<details><summary>" + n(i) + " · " + d[0] +
    " <small> / " + F[i] + "</small></summary>" +
    d[3] + code(i) + link("c" + i, "Đọc lời giải thích") +
    "</details>"
  );
}
function catalogRows(p, q = "", page = 1, all = false) {
  const recipes = p == 5,
    terms = p == 8,
    query = norm(q.trim());
  const rows = recipes
    ? D.map((d, i) => [F[i], i, [n(i), d[3], d[4]].join(" ")])
    : terms
    ? Object.keys(dict)
        .sort((a, b) => a.localeCompare(b, "vi"))
        .map((k) => [k, dict[k][1], dict[k][0]])
    : A.map(([t, i, output, check], k) => [t, i, output + " " + check, k]);
  const hits = rows.filter(([t, i, d]) =>
    norm([t, d, D[i][0]].join(" ")).includes(query),
  );
  const total = hits.length,
    pages = Math.ceil(total / pageSize);
  if (!total)
    return '<p role="status">Không tìm thấy kết quả. Thử từ khóa ngắn hơn hoặc xóa bộ lọc.</p>';
  page = Math.max(1, Math.min(pages, Math.floor(Number(page)) || 1));
  const start = all ? 0 : (page - 1) * pageSize,
    end = all ? total : Math.min(start + pageSize, total);
  const items = hits
    .slice(start, end)
    .map(([t, i, d, k]) =>
      recipes ? recipe(i) : terms
        ? "<details><summary>" +
          esc(t) +
          '</summary><div class="definition">' +
          esc(d) +
          "<br>" +
          link("c" + i, "Chương " + n(i) + " · " + D[i][0]) +
          "</div></details>"
        : link(
            "c" + i,
            '<span class="num">' +
              n(k) +
              '</span><span class="txt">' +
              esc(t) +
              "<small><b>Đầu ra</b> · " + esc(A[k][2]) +
              "</small><small><b>Tự kiểm tra</b> · " + esc(A[k][3]) +
              "</small><small>" +
              D[i][0] +
              '</small></span><span class="muted">›</span>',
            "item",
          ),
    )
    .join("");
  const list = terms || recipes ? items : '<div class="box">' + items + "</div>";
  if (all) return list;
  const control = (j, label, aria) =>
    '<button aria-label="' +
    aria +
    '" onclick="changePage(' +
    j +
    ')" ' +
    (j === page
      ? 'aria-current="page"'
      : j < 1 || j > pages
        ? "disabled"
        : "") +
    ">" +
    label +
    "</button>";
  const nums = Array.from({ length: pages }, (_, k) => k + 1).filter(
    (j) => Math.abs(j - Math.min(Math.max(page, 3), pages - 2)) <= 2,
  );
  return (
    '<div class="catalog-status" role="status">' +
    (start + 1) +
    "–" +
    end +
    " / " +
    total +
    (recipes ? " công thức" : terms ? " thuật ngữ" : " ý tưởng") +
    " · Trang " +
    page +
    " / " +
    pages +
    "</div>" +
    list +
    (pages > 1
      ? '<div class="pager noPrint" role="group" aria-label="Phân trang">' +
        control(page - 1, "←", "Trang trước") +
        nums.map((j) => control(j, j, "Trang " + j)).join("") +
        control(page + 1, "→", "Trang sau") +
        "</div>"
      : "")
  );
}
function changePage(page, filtering = false) {
  const q = $("#filter").value;
  const hash =
    "#" +
    route +
    "-p" +
    page +
    (q ? "?" + new URLSearchParams({ q }) : "");
  if (filtering) {
    history.replaceState(null, "", hash);
    $("#catalog").innerHTML = catalogRows(route, q, 1);
  } else if (location.hash !== hash) location.hash = hash;
}
function catalog(p) {
  if (B.classList.contains("all")) return catalogRows(p, "", 1, true);
  const label =
    p == 5 ? "Tìm công thức, tên file hoặc đoạn mã" :
    p == 8 ? "Tìm thuật ngữ hoặc định nghĩa" : "Tìm ý tưởng hoặc chương";
  const q =
    new URLSearchParams(location.hash.split("?")[1]).get("q") || "";
  const page = location.hash.split("?")[0].split("-p")[1];
  return (
    '<input class="noPrint" type="search" id="filter" aria-label="' +
    label +
    '" placeholder="' +
    label +
    '…" oninput="changePage(1,true)"><div id="catalog" tabindex="-1">' +
    catalogRows(p, q, page) +
    "</div>"
  );
}
function labs() {
  return L.map(
    ([id, t, ...steps], j) =>
      '<details id="lab' +
      j +
      '"><summary>' +
      t +
      ' <small id="lc' +
      j +
      '">' +
      steps.filter((v, k) => s["l" + j + k]).length +
      " / " +
      steps.length +
      "</small></summary>" +
      link("c" + id, "Đọc chương " + n(id)) +
      steps
        .map(
          (v, k) =>
            '<label class="check"><input type="checkbox" ' +
            (s["l" + j + k] ? "checked" : "") +
            ' onchange="tick(' +
            j +
            "," +
            k +
            ',this.checked)">' +
            v +
            "</label>",
        )
        .join("") +
      "</details>",
  ).join("");
}
function tick(j, k, v) {
  s["l" + j + k] = v;
  save();
  $("#lc" + j).textContent =
    $("#lab" + j).querySelectorAll(":checked").length +
    " / " +
    (L[j].length - 2);
}
function path(map) {
  return G.map(
    ([x, a, b, t], j) =>
      '<section class="topic ' +
      (map ? "box pad" : "") +
      '"><h3>' +
      n(j) +
      " · " +
      x +
      '</h3><p class="muted">' +
      t +
      "</p>" +
      (map
        ? '<div class="row">' +
          D.slice(a, b)
            .map((d, k) =>
              link(
                "c" + (+a + k),
                d[0],
                "btn " + (s["d" + (+a + k)] ? "done" : ""),
              ),
            )
            .join("") +
          "</div>"
        : list(a, b)) +
      "</section>",
  ).join("");
}
function view(p) {
  let h = (x) => title(pages[p], x);
  switch (+p) {
    case 0:
      return home();
    case 1:
      return (
        h(
          "8 phần · 23 chương. Mỗi chương có ví dụ, lưu ý và câu hỏi tự kiểm tra.",
        ) + path(false)
      );
    case 2:
      return (
        h(
          "Chọn một chủ đề để mở bài. Chấm xanh đặc đánh dấu chương đã học.",
        ) +
        '<div class="tools">' +
        link("c8", "Muốn build EXE") +
        link("c13", "Muốn đăng web") +
        link("c11", "Muốn giữ kín code") +
        "</div>" +
        path(true)
      );
    case 3:
      return (
        h("Các chương bạn đã đánh dấu để đọc lại.") +
        (D.map((d, i) => (s["b" + i] ? item(i) : "")).join("") ||
          "<p>Chưa có chương nào. Mở một bài, chọn Lưu bài ở góc trên.</p>" +
            link(1, "Chọn chương"))
      );
    case 4:
      return (
        h(
          "Dùng repo thử và dữ liệu giả. Đánh dấu từng bước khi đã tự kiểm tra kết quả.",
        ) + labs()
      );
    case 5:
      return (
        h(
          "Mở từng mục để lấy mã. Đọc điều kiện trong chương trước khi chạy, nhất là lệnh tạo release và đẩy image.",
        ) +
        catalog(5)
      );
    case 6:
      return (
        h(
          "Theo dõi một bản sửa từ máy lập trình đến máy khách. Chọn từng bước để xem trách nhiệm của mỗi hệ thống.",
        ) +
        sim() +
        "<h2>Kiến trúc cho một nhóm nhỏ</h2>" +
        [
          [
            "Kho riêng · hoa-don-src",
            "Nhánh sửa lỗi, PR và test cùng ở đây. Mỗi lần merge tạo một mốc có thể truy vết. Máy build chỉ cần quyền đọc.",
            6,
          ],
          [
            "Phòng kiểm thử · Actions",
            "Linux chạy test nhanh. Windows tạo EXE. Job duyệt nhận đúng artifact, kiểm tra tên và nguồn gốc. Khóa ký nằm ngoài repo.",
            8,
          ],
          [
            "Phân phối · hoa-don-downloads",
            "GitHub App được ghi vào repo đích tạo draft. Người phụ trách kiểm tra ghi chú trước khi xuất bản. Pages giữ tài liệu hướng dẫn.",
            11,
          ],
          [
            "Máy khách · HoaDon",
            "Ứng dụng đọc endpoint công khai, xác minh bản cập nhật rồi hỏi khách. Dữ liệu hóa đơn và token quản trị không đi vào repo.",
            12,
          ],
          [
            "Dịch vụ riêng · VPS",
            "API cấp phép và cơ sở dữ liệu ở hạ tầng riêng. Staging thử image trước production. Sao lưu database độc lập với mã nguồn.",
            15,
          ],
          [
            "Phản hồi · Issues",
            "Khách gửi dữ liệu giả để tái hiện lỗi. Gắn issue vào milestone, liên kết PR và ghi chú phiên bản tiếp theo.",
            4,
          ],
        ]
          .map(
            ([t, v, i]) =>
              '<div class="box pad"><h3>' +
              t +
              "</h3><p>" +
              v +
              "</p>" +
              link("c" + i, "Xem " + D[i][0]) +
              "</div>",
          )
          .join("")
      );
    case 7:
      return (
        h("Chọn một ý tưởng để mở chương hướng dẫn thực hành.") +
        catalog(7)
      );
    case 8:
      return (
        h("Mở thuật ngữ để xem giải thích và chương liên quan.") +
        catalog(8)
      );
    case 9:
      return (
        h(
          "Tiến độ lưu trên thiết bị này trong hồ sơ trình duyệt đang dùng. Hai người dùng chung hồ sơ sẽ dùng chung tiến độ trên trang này. Hãy xuất bản sao trước khi xóa dữ liệu trang, đổi máy hoặc chuyển giữa bản online và offline.",
        ) +
        personal.panel() +
        "<p>Trong mỗi chương, bấm <b>Sao chép link</b> để lấy liên kết đến đoạn đang xem. Bạn có thể mở link này trên điện thoại. Link chỉ chứa vị trí đọc, không chứa điểm hay tiến độ. Bản offline tạo link đến GitHub Pages.</p><h2>Tiến độ cá nhân</h2><p>" +
        count() +
        " chương đã học · " +
        D.filter((d, i) => s["q." + d[8].id] != null).length +
        " câu đã trả lời. " +
        (persist ? "" : "Trình duyệt đang chặn lưu trữ. ") +
        'Nếu không kết nối GitHub, bạn có thể xuất file JSON và nhập trên máy mới. Nhập sẽ thay thế tiến độ hiện tại.</p><div class="tools">' +
        btn("backup()", "Xuất tiến độ") +
        previousBackup() +
        '<label class="btn" style="cursor:pointer;padding:6px 10px;font-size:14px">Nhập tiến độ<input hidden type="file" accept=".json" onchange="restore(this)"></label>' +
        btn("s.dark=!s.dark;save();chromeUI()", "Đổi sáng tối") +
        '</div><h2>In và đọc ngoại tuyến</h2><p>Chọn Lưu dưới dạng PDF trong hộp thoại in nếu thiết bị hỗ trợ. Nút máy in trên thanh trên cùng chỉ in trang đang đọc. Mở bản HTML bằng trình duyệt có JavaScript.</p><div class="tools">' +
        btn("printing(true)", "In toàn bộ sách", "primary") +
        btn("downloadBook()", I(18) + " Tải HTML") +
        "</div><h2>Tài liệu tra cứu</h2><p>Ví dụ dùng cho GitHub.com. Phiên bản action, tính năng theo gói và giá có thể đổi. Khi triển khai thật, kiểm tra tài liệu của từng action và ghim SHA đã xác minh. Liên kết bên ngoài cần Internet.</p>" +
        refs.map(([t, v]) => linkExternal(t, v)).join("") +
        "<h2>Tìm nhanh</h2><p>Nhấn Ctrl K, ⌘ K hoặc / để tìm cả từ không dấu. Trên điện thoại, chạm kính lúp. Nhấn Esc để đóng.</p>"
      );
  }
}
function linkExternal(t, v) {
  return (
    '<a class="btn" href="https://' +
    v +
    '" target="_blank" rel="noopener">' +
    t +
    "</a> "
  );
}
function download(name, v, m) {
  let a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([v], { type: m }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
function downloadBook() {
  let el = document.documentElement.cloneNode(true);
  for (let e of el.querySelectorAll(
    "aside,header,article,#results,#toast,#paper,#storage-warning",
  ))
    e.innerHTML = "";
  el.querySelector("body").className = "";
  el.querySelector("#storage-warning").hidden = true;
  el.querySelector("dialog").removeAttribute("open");
  download(
    "GitHub-Mastery.html",
    "<!doctype html>" + el.outerHTML,
    "text/html;charset=utf-8",
  );
}
let originalCatalog;
onbeforeprint = () => {
  const list = $("#catalog");
  if (!list || originalCatalog || B.classList.contains("all")) return;
  originalCatalog = [...list.childNodes];
  list.innerHTML = catalogRows(route, $("#filter").value, 1, true);
  list.querySelectorAll("details").forEach((el) => (el.open = true));
};
function printing(all) {
  B.classList.remove("open");
  if (all) {
    B.classList.add("all");
    $("#paper").innerHTML =
      title("GitHub Mastery", "Cẩm nang thực hành · 23 chương · Biên soạn bởi Marcus Tran") +
      list() +
      D.map((d, i) => chapter(i, true)).join("") +
      [4, 6, 7, 8, 9]
        .map(
          (k) =>
            '<section style="break-before:page">' +
            view(k) +
            "</section>",
        )
        .join("");
  }
  for (let el of document.querySelectorAll(
    (all ? "#paper" : "article") + " details:not([open])",
  )) {
    el.open = true;
    el.dataset.auto = 1;
  }
  window.print();
}
onafterprint = () => {
  if (originalCatalog) {
    $("#catalog")?.replaceChildren(...originalCatalog);
    originalCatalog = null;
  }
  B.classList.remove("all");
  $("#paper").innerHTML = "";
  document.querySelectorAll("[data-auto]").forEach((e) => {
    e.open = false;
    delete e.dataset.auto;
  });
};
function searchBox() {
  B.classList.remove("open");
  $("dialog").showModal();
  let el = $("dialog input");
  el.value = "";
  lookup("");
  el.focus();
}
function lookup(v) {
  if (!v.trim()) {
    $("#results").innerHTML =
      '<p class="muted">Tìm theo tên bài, thuật ngữ hoặc câu lệnh. Có thể gõ không dấu.</p>';
    return;
  }
  let q = norm(v.trim()),
    a = pages.map((t, i) => [t, i]),
    other = a
      .filter(([x]) => norm(x).includes(q))
      .map(([t, i]) => link(i, t, "item"))
      .join(""),
    out = D.map((d, i) => {
      let extras =
        V[i] +
        " " +
        A.filter((x) => x[1] == i)
          .map((x) => x.join(" "))
          .join(" ") +
        " " +
        L.filter((x) => x[0] == i).join(" ");
      return norm(d.join(" ") + " " + d[8].choices.map(x => x[1]).join(" ") + " " + extras).includes(q) ? item(i) : "";
    }).join("");
  $("#results").innerHTML =
    other + out || "<p>Chưa thấy kết quả. Thử “build” hoặc “repo”.</p>";
}
function rememberPosition() {
  if (idx < 0 || !$(".lesson")) return;
  const part = Array.from($(".lesson").children).findIndex(el => el.getBoundingClientRect().bottom > 92);
  if (part >= 0 && (s.part !== part || s.last !== idx)) {
    s.last = idx;
    s.part = part;
    save();
  }
}
let positionTimer;
addEventListener("scroll", () => {
  clearTimeout(positionTimer);
  positionTimer = setTimeout(rememberPosition, 250);
}, { passive: true });
addEventListener("pagehide", rememberPosition);
document.addEventListener("click", e => {
  if (e.target.closest('a[href^="#"]')) rememberPosition();
});
async function copyPosition() {
  const parts = Array.from(
    document.querySelectorAll("article .lesson > *"),
  );
  const part = parts.findIndex(
    (el) => el.getBoundingClientRect().bottom > 92,
  );
  const url = new URL(
    location.protocol === "file:"
      ? "https://marcustr98.github.io/github-mastery/"
      : location.href,
  );
  url.hash = "c" + idx + "-p" + Math.max(0, part);
  try {
    await navigator.clipboard.writeText(url.href);
    toast("Đã sao chép link. Mở trên thiết bị khác để đọc tiếp.");
  } catch {
    prompt("Sao chép link đến đoạn đang đọc", url.href);
  }
}
function render(keep = false) {
  const [page, part] = location.hash.slice(1).split("?")[0].split("-p");
  route = page || "0";
  idx = /^c\d{1,2}$/.test(route) ? Number(route.slice(1)) : -1;
  if (!D[idx] && !/^[0-9]$/.test(route)) {
    idx = -1;
    route = "0";
  }
  if (idx >= 0 && !keep) {
    s.part = Number.isInteger(+part) && +part >= 0 && +part < 100 ? +part : 0;
    s.last = idx;
    save();
  }
  clearTimeout(timer);
  B.classList.remove("open");
  chromeUI();
  $("article").innerHTML = idx >= 0 ? chapter(idx) : view(route);
  if ($("#filter"))
    $("#filter").value =
      new URLSearchParams(location.hash.split("?")[1]).get("q") || "";
  const active = $("nav .active");
  if (active) {
    active.setAttribute("aria-current", "page");
    if (active.offsetTop + active.offsetHeight > $("nav").clientHeight)
      $("nav").scrollTop = active.offsetTop - $("nav").clientHeight / 2;
  }
  document.title =
    (idx >= 0 ? D[idx][0] : pages[route]) + " · GitHub Mastery";
  if ($("#stage")) move(0);
  if (!keep) {
    const target =
      idx >= 0 &&
      /^\d+$/.test(part) &&
      $("article .lesson").children[Number(part)];
    if (target) target.scrollIntoView();
    else scrollTo(0, 0);
  }
}
onhashchange = (e) => {
  render();
  if (
    $("#catalog") &&
    new URL(e.oldURL).hash.startsWith("#" + route + "-p")
  )
    $("#catalog").focus({ preventScroll: true });
};
document.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    $("dialog").close();
    B.classList.remove("open");
  }
});
onkeydown = (e) => {
  if (e.isComposing) return;
  if (e.key === "Escape" && B.classList.contains("open")) {
    B.classList.remove("open");
    $("header button").focus();
  }
  if (
    ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") ||
    (e.key === "/" && e.target.tagName !== "INPUT")
  ) {
    e.preventDefault();
    searchBox();
  }
  if (e.key === "Enter" && e.target === $("dialog input"))
    $("#results a")?.click();
};
render();
